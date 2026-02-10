---
layout: page.njk
title: Contact
permalink: /contact/
---
<div id="success-message" style="display: none; background: #d4edda; color: #155724; padding: 1rem; margin-bottom: 1rem; border-radius: 4px;">
  Thank you for your message! I'll get back to you soon.
</div>

<p>Have a question or just want to say hi? Feel free to reach out!</p>

<form action="/api/contact" method="POST">
  <label for="name">Name</label>
  <input type="text" id="name" name="name" required>
  
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required>
  
  <label for="message">Message</label>
  <textarea id="message" name="message" rows="5" required></textarea>
  
  <button type="submit">Send Message</button>
</form>

<script>
  if (window.location.search.includes('success=true')) {
    document.getElementById('success-message').style.display = 'block';
  }
</script>
