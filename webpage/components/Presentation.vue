<script setup lang="ts">
</script>

<template>
    <div class="grid grid-cols-1 md:grid-cols-2 pt-12 md:pt-24">
        <div>
            <img src="../assets/man-with-dog.png" class="mx-auto" />
        </div>
        <div class="flex flex-col gap-5 md:text-right md:order-first">
            <h3 class="flex flex-col">
                <span
                    class="font-bold text-2xl"
                    v-motion
                    :initial="{
                        opacity: 0,
                        x: -10,
                    }"
                    :enter="{
                        opacity: 1,
                        x: 0,
                        transition: {
                            duration: 500,
                        },
                    }"
                >
                    Cristian
                </span>
                <span
                    class="font-black text-5xl"
                    v-motion
                    :initial="{
                        opacity: 0,
                        x: -10,
                    }"
                    :enter="{
                        opacity: 1,
                        x: 0,
                        transition: {
                            delay: 200,
                            duration: 500,
                        },
                    }"
                >
                    Pachón-García
                </span>
            </h3>
            <div
                v-motion
                :initial="{
                    opacity: 0,
                    y: 10,
                }"
                :enter="{
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 700,
                    },
                }"
            >
                <p>
                    Cristian Pachón García is a Ph.D. Candidate at the Universitat Politècnica de Catalunya since  1-12-2020 in the Explainable Machine Learning field, holding a 3 years AQU Doctorate Scholarship. He holds a B.Sc. in Mathematics (2010, UPC), and a M.Sc. in Statistics and Operations Research (2019, UPC). He has followed two Postgraduate Programs at UPC: one in Artificial Intelligence with Deep Learning (2020) and another one in Quantitative Techniques for Financial Products (2012).
                </p>

                <p>
                    He has professional experience as Risk Analyst (Banc Sabadell, 2 years), developing risk models in order to manage the credit portfolio using Machine Learning algorithms, Data Scientist (Pagantis, 5 years) reducing credit and fraud risk and increasing customer acceptance by means of Machine Learning algorithms, and Machine Learning Engineer (Softonic, 1 year), improving the main KPI's using Machine Learning algorithms.
                </p>
            </div>
        </div>
    </div>
</template>
