// ---------- ADD DEPENDENT ----------
const addBtn = document.getElementById('addDep');
const form   = document.getElementById('quoteForm');
let depCount = 0;

addBtn?.addEventListener('click', () => {
  depCount++;
  const section = document.createElement('section');
  section.className = 'person';
  section.innerHTML = `
    <h2>Dependent / Spouse ${depCount}</h2>
    <label>First Name <input type="text" name="dep${depCount}_first" required></label>
    <label>Last Name <input type="text" name="dep${depCount}_last" required></label>
    <label>Date of Birth <input type="date" name="dep${depCount}_dob" required></label>
    <label>Height (inches) <input type="number" name="dep${depCount}_height" min="0" required></label>
    <label>Weight (lbs) <input type="number" name="dep${depCount}_weight" min="0" required></label>
    <fieldset>
      <legend>Check any conditions that apply</legend>
      <label><input type="checkbox" name="dep${depCount}_conditions" value="pregnancy"> Currently pregnant</label>
      <label><input type="checkbox" name="dep${depCount}_conditions" value="cancer"> Cancer</label>
      <label><input type="checkbox" name="dep${depCount}_conditions" value="diabetes"> Diabetes</label>
      <label><input type="checkbox" name="dep${depCount}_conditions" value="stroke"> Stroke</label>
      <label><input type="checkbox" name="dep${depCount}_conditions" value="arthritis"> Arthritis</label>
      <label><input type="checkbox" name="dep${depCount}_conditions" value="asthma"> Asthma</label>
      <label><input type="checkbox" name="dep${depCount}_conditions" value="heart"> Heart disease</label>
      <label><input type="checkbox" name="dep${depCount}_conditions" value="mental"> Mental-health disorder</label>
    </fieldset>`;
  form.insertBefore(section, addBtn);
});

// ---------- REDIRECT TO CONFIRMATION ----------
form?.addEventListener('submit', e => {
  e.preventDefault();
  window.location.href = 'confirmation.html';
});
