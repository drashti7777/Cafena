function validateForm() {
    var name = document.getElementById('name').value;
    var phone = document.getElementById('phone').value;
    var password = document.getElementById('password').value;
    var confirmPassword = document.getElementById('confirm-password').value;
    var pincode = document.getElementById('pincode').value;

    if (name === '') {
      alert('Enter your name.');
      return false;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert('Phone number must contain exactly 10 digits.');
      return false;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return false;
    }

    if (!/^\d{6}$/.test(pincode)) {
      alert('Pincode must contain exactly 6 digits.');
      return false;
    }

    return true;
  }