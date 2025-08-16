const adviceBtn = document.querySelector('.adviceBtn');
const advicep = document.querySelector('.theAdvice');

// ✅ Added: Select the loader element
const loader = document.querySelector('.loader');

adviceBtn.addEventListener('click', fetshAdvice);

async function fetshAdvice() {
    //1 Disable the button and show a loading state 
    adviceBtn.disabled = true;
    advicep.textContent = "";

    // ✅ Added: Show loader when fetching
    loader.style.display = "block";

    try {
        // Call the api
        const responce = await fetch("https://api.adviceslip.com/advice");
        if (!responce.ok) {
            throw new Error(`HTTP ${responce.status}`)
        }
        //parse Json
        const data = await responce.json();

        //update the ui
        advicep.textContent = `"${data.slip.advice}"`;

    } catch (err) {
        //handles error
        advicep.textContent = `OOPS: ${err.message}`;
    } finally {
        // ✅ Added: Hide loader after fetch is done
        loader.style.display = "none";

        //reenable button 
        adviceBtn.disabled = false;
    }
}
