

        async function hackingterminal(params) {

            document.getElementById('one').classList.add('loading');
            let promise1 = new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve('Initializing Haking')
                }, 5000);
            });

            let result1 = await promise1;
            document.getElementById('one'); one.innerText = result1;
            one.classList.add('loading');


            document.getElementById('two').classList.add('loading');
            let promise2 = new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve('Reading Your Files')
                }, 7000);
            });

            let result2 = await promise2;
            document.getElementById('two'); two.innerText = result2;
            two.classList.add('loading');

            document.getElementById('three').classList.add('loading');
            let promise3 = new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve('Password File Detected')
                }, 10000);
            });

            let result3 = await promise3;
            document.getElementById('three'); three.innerText = result3;
            three.classList.add('loading');

            document.getElementById('four').classList.add('loading');
            let promise4 = new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve('Sending All password And Personal File To Server')
                }, 5000);
            });

            let result4 = await promise4;
            document.getElementById('four'); four.innerText = result4;
            four.classList.add('loading');

            document.getElementById('five').classList.add('loading');
            let promise5 = new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve('Cleaning up')
                }, 2000);
            });

            let result5 = await promise5;
            document.getElementById('five'); five.innerText = result5;
            five.classList.add('loading');
        }
        hackingterminal();