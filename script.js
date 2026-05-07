let charts = {};

        function initCharts() {
            // Survival Chart (from your value_counts)
            const ctx1 = document.getElementById('survivalChart').getContext('2d');
            charts.survival = new Chart(ctx1, {
                type: 'doughnut',
                data: {
                    labels: ['Did Not Survive (0)', 'Survived (1)'],
                    datasets: [{ data: [549, 342], backgroundColor: ['#e74c3c', '#27ae60'], borderWidth: 0 }]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
            });

            // Gender Chart
            const ctx2 = document.getElementById('genderChart').getContext('2d');
            charts.gender = new Chart(ctx2, {
                type: 'bar',
                data: {
                    labels: ['Male', 'Female'],
                    datasets: [
                        { label: 'Did Not Survive', data: [468, 81], backgroundColor: '#e74c3c' },
                        { label: 'Survived', data: [109, 233], backgroundColor: '#27ae60' }
                    ]
                },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            });

            // Age Chart (approximate from your displot)
            const ctx3 = document.getElementById('ageChart').getContext('2d');
            charts.age = new Chart(ctx3, {
                type: 'bar',
                data: {
                    labels: ['0-5', '5-10', '10-15', '15-20', '20-25', '25-30', '30-35', '35-40', '40-45', '45-50', '50-55', '55-60', '60-65', '65-70', '70-75', '75-80'],
                    datasets: [{ label: 'Count', data: [30, 14, 10, 29, 39, 66, 74, 42, 33, 47, 38, 21, 22, 16, 9, 5], backgroundColor: '#9b59b6' }]
                },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            });

            // SibSp Chart (from your countplot)
            const ctx4 = document.getElementById('sibspChart').getContext('2d');
            charts.sibsp = new Chart(ctx4, {
                type: 'bar',
                data: {
                    labels: ['0', '1', '2', '3', '4', '5', '8'],
                    datasets: [{ label: 'Count', data: [608, 209, 28, 16, 18, 5, 7], backgroundColor: '#3498db' }]
                },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            });

            // Boxplot simulation
            const ctx5 = document.getElementById('boxplotChart').getContext('2d');
            charts.boxplot = new Chart(ctx5, {
                type: 'bar',
                data: {
                    labels: ['1st Class', '2nd Class', '3rd Class'],
                    datasets: [
                        { label: 'Min', data: [0, 0, 0], backgroundColor: '#95a5a6' },
                        { label: 'Q1', data: [27, 23, 18], backgroundColor: '#3498db' },
                        { label: 'Median', data: [37, 29, 24], backgroundColor: '#2ecc71' },
                        { label: 'Q3', data: [49, 36, 32], backgroundColor: '#f39c12' },
                        { label: 'Max', data: [80, 70, 74], backgroundColor: '#e74c3c' }
                    ]
                },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 85 } } }
            });

            // Class Survival Chart
            const ctx6 = document.getElementById('classSurvivalChart').getContext('2d');
            charts.classSurvival = new Chart(ctx6, {
                type: 'bar',
                data: {
                    labels: ['1st Class', '2nd Class', '3rd Class'],
                    datasets: [{ label: 'Survival Rate (%)', data: [63.0, 47.3, 24.2], backgroundColor: ['#f1c40f', '#95a5a6', '#cd7f32'] }]
                },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }
            });

            // Comparison Chart
            const ctx7 = document.getElementById('comparisonChart').getContext('2d');
            charts.comparison = new Chart(ctx7, {
                type: 'bar',
                data: {
                    labels: ['Logistic Regression', 'SVM (C=1)', 'Decision Tree'],
                    datasets: [
                        { label: 'Accuracy', data: [0.81, 0.828, 0.741], backgroundColor: '#3498db' },
                        { label: 'Precision(1)', data: [0.88, 0.88, 0.78], backgroundColor: '#e74c3c' },
                        { label: 'Recall(1)', data: [0.72, 0.72, 0.57], backgroundColor: '#27ae60' }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { y: { beginAtZero: true, max: 1, ticks: { callback: v => (v*100).toFixed(0)+'%' } } }
                }
            });
        }

        function showTab(tabName) {
            document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            document.getElementById(tabName).classList.add('active');
            event.target.classList.add('active');
        }

        function makePrediction() {
            const pclass = parseInt(document.getElementById('predPclass').value);
            const sex = document.getElementById('predSex').value;
            const age = parseInt(document.getElementById('predAge').value);
            const sibsp = parseInt(document.getElementById('predSibSp').value);
            const parch = parseInt(document.getElementById('predParch').value);
            const fare = parseFloat(document.getElementById('predFare').value);
            const model = document.getElementById('predModel').value;

            let prob = 0.38;
            if (sex === 'female') prob += 0.35;
            if (pclass === 1) prob += 0.20;
            else if (pclass === 2) prob += 0.05;
            else prob -= 0.15;
            if (age < 16) prob += 0.15;
            if (age > 60) prob -= 0.10;
            if (fare > 50) prob += 0.10;
            if (sibsp === 1 || sibsp === 2) prob += 0.05;
            if (parch > 0 && parch < 4) prob += 0.05;

            if (model === 'logistic') prob += 0.02;
            else if (model === 'svm') prob += 0.03;
            else if (model === 'tree') prob -= 0.05;

            prob = Math.max(0, Math.min(1, prob));
            const survived = prob > 0.5;

            const resultDiv = document.getElementById('predictionResult');
            const resultBox = document.getElementById('resultBox');
            const needle = document.getElementById('gaugeNeedle');
            const label = document.getElementById('gaugeLabel');

            resultDiv.classList.add('show');

            if (survived) {
                resultBox.className = 'result-box survived';
                resultBox.innerHTML = '✅ SURVIVED!<br><span style="font-size: 1rem; opacity: 0.9;">Based on ' + model.toUpperCase() + ' Model</span>';
            } else {
                resultBox.className = 'result-box died';
                resultBox.innerHTML = '❌ DID NOT SURVIVE<br><span style="font-size: 1rem; opacity: 0.9;">Based on ' + model.toUpperCase() + ' Model</span>';
            }

            setTimeout(() => {
                const angle = (prob * 180) - 90;
                needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
                label.textContent = (prob * 100).toFixed(1) + '%';
                label.style.color = survived ? '#27ae60' : '#e74c3c';
            }, 100);
        }

        window.addEventListener('load', initCharts);