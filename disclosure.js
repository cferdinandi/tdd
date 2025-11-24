customElements.define('show-hide', class extends HTMLElement {

	/**
	 * Runs each time the element is appended to or moved in the DOM
	 */
	connectedCallback () {
		// Get the elements
		this.btn = this.querySelector('button');
		const selector = this.getAttribute('target');
		this.content = selector ? document.querySelector(selector) : null;

		// If there's no button or content, end early
		if (!this.btn || !this.content) {
			console.warn('<show-hide>', 'Please provide a button and matching content');
			return;
		}

		// If content is missing ID
		if (!this.content.id) {
			console.warn('<show-hide>', 'Content must have a valid ID');
			return;
		}

		// Add required ARIA to button
		this.btn.setAttribute('aria-expanded', 'false');
		this.btn.setAttribute('aria-controls', this.content.id);

		// Hide the content on initialization
		this.content.setAttribute('hidden', '');

		// Listen for click events
		this.btn.addEventListener('click', this);
	}

	/**
	 * Handle events on the Web Component
	 */
	handleEvent () {
		const shouldHide = this.btn?.getAttribute('aria-expanded') === 'true';
		this.content?.toggleAttribute('hidden', shouldHide);
		this.btn?.setAttribute('aria-expanded', shouldHide ? 'false' : 'true');
	}

});