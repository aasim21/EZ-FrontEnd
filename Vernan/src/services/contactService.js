export async function handleContactForm(name, email, phone, message) {
  try {
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        message,
      }),
    };

    const response = await fetch(
      "https://vernanbackend.ezlab.in/api/contact-us/",
      requestOptions
    );
    const data = await response.json();

    if (!response.ok) throw data;
    return data;
  } catch (error) {
    alert(error.message);
  }
}
