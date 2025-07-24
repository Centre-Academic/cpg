import { defineStore } from 'pinia';
import { toPlainText } from '@portabletext/vue';

export const useCoursesStore = defineStore('courses', () => {
    const courses = ref<Course[]>();

    async function fetchCourses(currently?: 'currently') {
        if (currently && !!courses.value) return;

        const order = currently ? ' | order(semester asc, hours desc)' : ' | order(academicYear desc, hours desc)';
        const filter = currently ? `
            && dateTime(array::join([academicYear, '-09-01T00:00:00Z'], '')) < dateTime(now())
            && dateTime(array::join([academicYear + 1, '-08-31T00:00:00Z'], '')) > dateTime(now())
        ` : '';
        const options = currently ? {} : {
            transform: (input: Course[]) => input.map(course => ({
                ...course,
                plainText: [
                    course.academicYear,
                    course.subject,
                    course.programme,
                    course.school,
                    course.description ? toPlainText(course.description) : '',
                ].join(' '),
            })),
        };

        const { data, error } = await useSanityQuery<Course[]>(groq`*[_type == 'teaching'${filter}]${order} {
            academicYear,
            semester,
            'subject': subject[_key == $languageCode][0].value,
            'programme': programme[_key == $languageCode][0].value,
            'school': school->name + select(defined(school->acronym) => ' (' + school->acronym + ')', ''),
            'description': description[_key == $languageCode][0].value,
        }`, {
            languageCode: useI18n().locale,
        }, options);

        if (error.value) {
            console.error(error.value);
        } else if (!data.value) {
            console.warn('Empty data returned on `teaching` query.');
        } else {
            courses.value = data.value;
        }
    }

    return {
        courses,
        fetchCourses,
    };
});
