window.onload = function () {
  document.getElementById("modal").style.display = "flex";
};

function submitModal() {
  const name = document.getElementById("modalNameInput").value.trim();
  const genderInput = document.querySelector('input[name="modalGender"]:checked');

  if (!name || !genderInput) {
    alert("氏名と性別を入力してください");
    return;
  }

  if (name.length > 20) {
    alert("氏名は20文字以内で入力してください");
    return;
  }

  document.getElementById("nameInput").value = name;
  const genderValue = genderInput.value;

  document.querySelectorAll('input[name="gender"]').forEach(radio => {
    radio.checked = (radio.value === genderValue);
  });

  closeModal();
}

function calculateBMI() {
  const height = parseFloat(document.getElementById("heightInput").value);
  const weight = parseFloat(document.getElementById("weightInput").value);

  if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
    alert("正しい身長と体重を入力してください");
    return;
  }

  const bmi = weight / Math.pow(height / 100, 2);
  document.getElementById("bmiOutput").value = bmi.toFixed(2);
}

function openModal() {
  const name = document.getElementById("nameInput").value.trim();

  if (name.length > 20) {
    alert("氏名は20文字以内で入力してください");
    return;
  }

  const genderInput = document.querySelector('input[name="gender"]:checked');
  const gender = genderInput ? genderInput.value : "未選択";

  alert(`氏名: ${name}\n性別: ${gender}`);
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
