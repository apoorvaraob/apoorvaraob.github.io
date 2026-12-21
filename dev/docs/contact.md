---
title: Contact
---

<div class="contact-container">
    <h1>Get in Touch</h1>
    <p class="contact-intro">I'd love to hear from you — whether you have a question, an opportunity, or just want to connect.</p>

    <div class="cta-row">
        <a class="btn-editorial primary" href="https://linkedin.com/in/apoorvaraob" target="_blank" rel="noopener"><i class="fab fa-linkedin"></i>&nbsp; LinkedIn</a>
        <a class="btn-editorial ghost" href="https://github.com/apoorvaraob" target="_blank" rel="noopener"><i class="fab fa-github"></i>&nbsp; GitHub</a>
    </div>

    <p class="contact-intro" style="margin-top:2.5rem;">Prefer a message? Drop me a note below.</p>

    <div class="form-wrapper">
        <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSdbS4O2yPSFUz_um-w9zFf_sPElTrB9kUjwoWc6UtglFUlaGw/viewform?embedded=true"
            width="100%"
            height="800"
            frameborder="0"
            marginheight="0"
            marginwidth="0">
            Loading…
        </iframe>
    </div>
</div>

<footer class="page-footer">
    <div class="footer-content">
        <p class="copyright">© <span id="footer-year">2026</span> Apoorva Rao Balevalachilu. All rights reserved.</p>
    </div>
</footer>

<script>
    (function () {
        var el = document.getElementById('footer-year');
        if (el) { el.textContent = new Date().getFullYear(); }
    })();
</script>

<style>
.contact-container {
    max-width: 680px;
    margin: 0 auto;
}

.form-wrapper {
    overflow: hidden;
    margin-bottom: 2rem;
}

.form-wrapper iframe {
    display: block;
}

.page-footer {
    border-top: 1px solid var(--border);
    margin-top: 2.5rem;
    padding-top: 1.25rem;
}

.footer-content {
    text-align: center;
    font-size: 0.85rem;
    color: var(--text-muted);
}

.footer-content .copyright {
    margin: 0;
}

@media (max-width: 768px) {
    .form-wrapper {
        margin: 0 -1rem 2rem;
    }
}
</style>
