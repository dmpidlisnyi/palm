"use strict"

document.addEventListener("DOMContentLoaded", () => {
	document.addEventListener("click", (e) => {
		const target = e.target;

		// ===== Бургер-меню =====
		if (target.closest(".icon-menu")) {
			document.body.classList.toggle("menu-open");
			return;
		}

		// ===== Мобільне підменю =====
		if (window.matchMedia("(any-hover: none)").matches) {
			const btn = target.closest(".menu__button");

			if (btn) {
				e.preventDefault();
				const parent = btn.closest(".menu__item");
				const isOpen = parent.classList.contains("is-open");

				// Закрити всі
				document.querySelectorAll(".menu__item.is-open").forEach((item) => {
					item.classList.remove("is-open");
					item.querySelector(".menu__button").setAttribute("aria-expanded", "false");
				});

				// Відкрити поточне
				if (!isOpen) {
					parent.classList.add("is-open");
					btn.setAttribute("aria-expanded", "true");
				}
				return;
			}

			// Закриття при кліку поза меню
			if (!target.closest(".menu")) {
				document.querySelectorAll(".menu__item.is-open").forEach((item) => {
					item.classList.remove("is-open");
					item.querySelector(".menu__button").setAttribute("aria-expanded", "false");
				});
			}
		}
	});
});
