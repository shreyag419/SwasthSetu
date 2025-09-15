document.addEventListener("DOMContentLoaded", () => {
  const faqButtons = document.querySelectorAll('.faq-question');

  faqButtons.forEach(button => {
    button.addEventListener('click', () => {
      const faq = button.parentElement;
      const answer = faq.querySelector('.faq-answer');
      const arrow = button.querySelector('.arrow');

      // If already active, collapse it
      if (faq.classList.contains('active')) {
        faq.classList.remove('active');
        answer.style.maxHeight = null;
        answer.style.padding = "0 15px";
        answer.style.display = "none";
        if (arrow) arrow.style.transform = "rotate(0deg)";
      } else {
        // Close other FAQs
        document.querySelectorAll('.faq').forEach(f => {
          f.classList.remove('active');
          f.querySelector('.faq-answer').style.maxHeight = null;
          f.querySelector('.faq-answer').style.padding = "0 15px";
          f.querySelector('.faq-answer').style.display = "none";
          const a = f.querySelector('.arrow');
          if (a) a.style.transform = "rotate(0deg)";
        });

        // Open current
        faq.classList.add('active');
        answer.style.display = "block";
        answer.style.maxHeight = answer.scrollHeight + 20 + "px";
        answer.style.padding = "15px";
        if (arrow) arrow.style.transform = "rotate(45deg)";
      }
    });
  });
});
