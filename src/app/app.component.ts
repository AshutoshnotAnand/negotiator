import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tn-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="announcement"><span class="announcement-dot"></span> Independent negotiation, built around you <span class="announcement-link">Discover how it works <span aria-hidden="true">↗︎</span></span></div>
    <header class="site-header">
      <a class="brand" href="#top" aria-label="The Negotiator home"><span class="brand-mark">N<span>.</span></span><span class="brand-name">the negotiator<small>INDEPENDENT REPRESENTATION</small></span></a>
      <nav class="main-nav" [class.open]="menuOpen"><a href="#how">How it works</a><a href="#expertise">What we negotiate</a><a href="#about">Our approach</a></nav>
      <a class="header-cta" href="#contact">Talk to a negotiator <span>↗︎</span></a>
      <button class="menu-toggle" type="button" (click)="menuOpen = !menuOpen" [attr.aria-expanded]="menuOpen" aria-label="Toggle navigation">☰</button>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-line"></span> IN YOUR CORNER, AT THE TABLE</div>
          <h1>Good deals don't<br>happen by <em>chance.</em></h1>
          <p class="hero-intro">They happen when someone knows what to ask for. We negotiate on your behalf, so you can move forward on terms that feel right.</p>
          <div class="hero-actions"><a class="button button-dark" href="#contact">Tell us what you're negotiating <span>↗︎</span></a><a class="text-link" href="#how">See how it works <span>↓</span></a></div>
          <div class="hero-proof"><div class="avatar-stack"><span>R</span><span>A</span><span>S</span><span>+</span></div><p><strong>A real person in your corner.</strong><br>Independent. Focused. On your side.</p></div>
        </div>
        <div class="hero-visual" aria-label="Illustration of a negotiation meeting">
          <div class="visual-topline"><span>THE NEGOTIATION ROOM</span><span>01 — 03</span></div>
          <div class="visual-art"><div class="sun-disc"></div><div class="window-shape"></div><div class="plant plant-left"><i></i><i></i><i></i><b></b></div><div class="table"></div><div class="chair chair-left"><b></b></div><div class="chair chair-right"><b></b></div><div class="person person-left"><div class="head"></div><div class="body"></div></div><div class="person person-right"><div class="head"></div><div class="body"></div></div><div class="paper"><span></span><span></span><span></span></div><div class="spark"><svg class="sparkle-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12.1 7.9 18.5 10 12.1 12.1 10 18.5 7.9 12.1 1.5 10 7.9 7.9 10 1.5Z"/></svg></div></div>
          <div class="visual-caption"><div><span class="caption-number">01</span><span>One client. One clear mandate.</span></div><span class="caption-rule"></span><span class="caption-status"><i></i> AT YOUR SIDE</span></div>
        </div>
        <div class="hero-side-note">INDEPENDENT BY DESIGN <span>—</span> CLIENT SIDE, ALWAYS</div>
      </section>

      <section class="fee-positioning"><div class="fee-positioning-copy"><div class="section-label"><span>OUR MODEL</span> CLIENT SIDE, ALWAYS</div><h2>Not a Broker.<br><em>Zero Seller Commissions.</em></h2><p>Traditional brokers earn a percentage of the total deal size—even if you overpay. We earn only from the verified price reduction or compensation uplift we win for you.</p></div><div class="fee-positioning-promise"><p><strong>You find the deal.</strong><strong>We negotiate the terms.</strong><strong>We share the savings.</strong></p><span>You bring the deal, offer, or dispute. We represent your interests, establish a verified baseline, and charge only on measurable value created.</span></div></section>

      <section class="trust-strip"><span>WE REPRESENT PEOPLE, NOT TRANSACTIONS</span><div><i><svg class="sparkle-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12.1 7.9 18.5 10 12.1 12.1 10 18.5 7.9 12.1 1.5 10 7.9 7.9 10 1.5Z"/></svg></i> Your interests first</div><div><i><svg class="sparkle-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12.1 7.9 18.5 10 12.1 12.1 10 18.5 7.9 12.1 1.5 10 7.9 7.9 10 1.5Z"/></svg></i> Clear, agreed fees</div><div><i><svg class="sparkle-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12.1 7.9 18.5 10 12.1 12.1 10 18.5 7.9 12.1 1.5 10 7.9 7.9 10 1.5Z"/></svg></i> You stay in control</div></section>

      <section class="intro-section" id="about"><div class="section-label"><span>01</span> A DIFFERENT KIND OF SUPPORT</div><div class="intro-content"><h2>You don't need<br>another <em>middleman.</em></h2><div class="intro-text"><p>You need someone who listens to what matters to you, prepares a thoughtful strategy, and speaks up for your interests when the conversation gets difficult.</p><p>You work directly with the negotiator handling your matter. We agree your priorities in writing, keep you updated, and bring decisions back to you. Before you appoint us, we’ll explain the negotiator’s relevant experience and any specialist support the matter needs. Our role is negotiation support—not legal advice or representation in court.</p><a href="#how" class="underlined-link">See how the engagement works <span>↗︎</span></a></div></div></section>

      <section class="expertise-section" id="expertise"><div class="section-heading"><div><div class="section-label"><span>02</span> WHERE WE CAN HELP</div><h2>Big conversations.<br><em>Better prepared.</em></h2></div><p>From a new offer to a complex commercial agreement, we help you find your footing and negotiate with purpose.</p></div>
        <div class="carousel-controls"><span>SCROLL TO EXPLORE <span class="carousel-count">07 SERVICES</span></span><div><button type="button" aria-label="Scroll services left" (click)="scrollServices(-1)">←</button><button type="button" aria-label="Scroll services right" (click)="scrollServices(1)">→</button></div></div>
        <div class="service-carousel" #serviceTrack role="group" aria-label="Negotiation services">
          <article class="service-card"><div class="service-icon">⌂</div><span class="service-index">01 / PROPERTY</span><h3>Flats &amp; property</h3><p>We negotiate purchase, rent and lease terms for you. We do not list or market property as a broker.</p><a href="#contact">Explore this service <span>↗︎</span></a></article>
          <article class="service-card"><div class="service-icon">⌁</div><span class="service-index">02 / LAND</span><h3>Land negotiations</h3><p>We help prepare and negotiate land purchase or sale terms. Property mandates are scoped within applicable rules.</p><a href="#contact">Explore this service <span>↗︎</span></a></article>
          <article class="service-card"><div class="service-icon">♡</div><span class="service-index">03 / FAMILY SETTLEMENTS</span><h3>Alimony &amp; maintenance</h3><p>Client side support in settlement discussions. A qualified advocate should advise on rights and review legal documents.</p><a href="#contact">Explore this service <span>↗︎</span></a></article>
          <article class="service-card"><div class="service-icon">◎</div><span class="service-index">04 / DISPUTE RESOLUTION</span><h3>Land disputes</h3><p>We support voluntary settlement discussions. Legal advice, formal notices and court representation belong with an advocate.</p><a href="#contact">Explore this service <span>↗︎</span></a></article>
          <article class="service-card"><div class="service-icon">⌘</div><span class="service-index">05 / BUSINESS</span><h3>Corporate deals</h3><p>We negotiate commercial terms with vendors and counterparties. Legal review of contracts remains with your counsel.</p><a href="#contact">Explore this service <span>↗︎</span></a></article>
          <article class="service-card"><div class="service-icon">↗︎</div><span class="service-index">06 / BIDDING</span><h3>Bidding &amp; auctions</h3><p>We help prepare your own legitimate bid and auction strategy. We never coordinate prices or bids with competitors.</p><a href="#contact">Explore this service <span>↗︎</span></a></article>
          <article class="service-card"><div class="service-icon"><svg class="sparkle-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12.1 7.9 18.5 10 12.1 12.1 10 18.5 7.9 12.1 1.5 10 7.9 7.9 10 1.5Z"/></svg></div><span class="service-index">07 / CAREER</span><h3>Salary &amp; career</h3><p>We help you make and negotiate your case on offers, raises and exits. You remain the decision maker and employee.</p><a href="#contact">Explore this service <span>↗︎</span></a></article>
        </div><p class="service-note">Every matter is different. We negotiate under your instructions; we do not provide legal advice, court representation, or brokerage services. We’ll confirm scope and suitability before accepting a mandate.</p>
      </section>

      <section class="principles-section"><div class="principles-heading"><div><div class="section-label"><span>03</span> HOW WE WORK</div><h2>Clear principles.<br><em>Every engagement.</em></h2></div><p>Trust is earned in the details. Here’s what you can expect when we represent you.</p></div><div class="principles-grid"><article><span class="principle-number">01</span><div class="principle-icon">↗︎</div><h3>Representation, Not Brokerage</h3><p>We do not list inventory or take hidden seller commissions. Our loyalty is bound by a written client mandate.</p></article><article><span class="principle-number">02</span><div class="principle-icon">✓</div><h3>Verified Baseline First</h3><p>We record the asking price, written quote or offer—and the scope and terms it covers—before negotiating.</p></article><article><span class="principle-number">03</span><div class="principle-icon">₹</div><h3>Direct Settlement Only</h3><p>You pay the counterparty directly. Any success fee is invoiced transparently after an agreed gain closes.</p></article><article><span class="principle-number">04</span><div class="principle-icon"><svg class="sparkle-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12.1 7.9 18.5 10 12.1 12.1 10 18.5 7.9 12.1 1.5 10 7.9 7.9 10 1.5Z"/></svg></div><h3>Compliance-Led Execution</h3><p>Property mandates respect RERA boundaries, tenders avoid anti-competitive bid rigging, and disputes engage qualified advocates.</p></article></div><div class="mandate-note"><strong>One client. One mandate.</strong><span>We represent one side only. We check for conflicts before accepting a matter and do not represent opposing parties in the same matter.</span></div></section>

      <section class="process-section" id="how"><div class="process-intro"><div class="section-label"><span>04</span> SIMPLE BY DESIGN</div><h2>Clear steps.<br><em>Your call, always.</em></h2><p>You set the goal. We bring preparation, perspective and a steady voice to the conversation.</p><a href="#contact" class="button button-light">Start with a conversation <span>↗︎</span></a></div><div class="steps"><article><span>01</span><div><h3>Tell us what's on the table</h3><p>Share the broad situation and what a good outcome would look like. We assess fit and check for conflicts.</p></div><b>↗︎</b></article><article><span>02</span><div><h3>Agree the mandate and fee</h3><p>We document your baseline, priorities, scope, fee calculation and when any success fee becomes payable.</p></div><b>↗︎</b></article><article><span>03</span><div><h3>We negotiate. You decide.</h3><p>We report progress, get your approval on decisions, and invoice an agreed success fee only after measurable gains close.</p></div><b>↗︎</b></article></div></section>

      <section class="calculator-section"><div class="calculator-copy"><div class="section-label"><span>05</span> A CLEARER WAY TO PRICE</div><h2>When savings<br>are measurable,<br><em>fees can be too.</em></h2><p>For eligible purchases, a success fee can be based on a documented baseline and the measurable gain achieved. For compensation matters, the baseline and uplift are set out in your written mandate.</p><ul class="fee-rules"><li>We agree the evidence, scope and calculation before work begins.</li><li>For a success-fee engagement, no measurable gain means no success fee.</li><li>Any separate fixed fee or expense must be disclosed and agreed in writing.</li></ul><span class="calculator-disclaimer">The 20% shown is an example only, not a standard rate or offer. Final terms depend on the matter and written agreement.</span></div><div class="calculator-card"><div class="calc-heading"><div><span class="calc-kicker">SAVINGS FEE ESTIMATOR</span><h3>See how it could work</h3></div><span class="calc-icon">↗︎</span></div><label for="asking">Starting price <span>Documented quote or asking price</span></label><div class="input-wrap"><span>₹</span><input id="asking" type="number" min="0" step="10000" [(ngModel)]="askingPrice" aria-label="Starting price in rupees"></div><label for="final">Negotiated price <span>What you agree to pay</span></label><div class="input-wrap"><span>₹</span><input id="final" type="number" min="0" step="10000" [(ngModel)]="finalPrice" aria-label="Negotiated price in rupees"></div><div class="calc-results"><div><span>Illustrative price reduction</span><strong>{{ formatRupees(savings) }}</strong></div><div><span>Example fee · 20%</span><strong>{{ formatRupees(fee) }}</strong></div></div><div class="calc-footnote"><span>↳</span> Compares these prices only. The written mandate defines verified savings and the fee trigger.</div></div></section>

      <section class="quote-section"><div class="quote-mark">“</div><blockquote>We don't take over your decision.<br>We help you make it <em>with confidence.</em></blockquote><div class="quote-rule"></div><span>THE NEGOTIATOR PROMISE</span></section>

      <section class="contact-section" id="contact"><div class="contact-copy"><div class="section-label"><span>06</span> LET'S START WITH A CONVERSATION</div><h2>What are you<br><em>negotiating?</em></h2><p>Share the broad situation and we’ll discuss fit, any conflict check, the right scope and next steps. No work begins until you approve a written mandate and fee.</p><div class="contact-assurance"><span><svg class="sparkle-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12.1 7.9 18.5 10 12.1 12.1 10 18.5 7.9 12.1 1.5 10 7.9 7.9 10 1.5Z"/></svg></span><p><strong>Keep this first note high level.</strong><br>Please don’t include sensitive documents or confidential details here.</p></div></div><form class="contact-form" (ngSubmit)="submitRequest()" #leadForm="ngForm"><div class="form-row"><label>Your name<input name="name" [(ngModel)]="form.name" required maxlength="120" placeholder="e.g. Aditi Sharma"></label><label>Email address<input type="email" name="email" [(ngModel)]="form.email" required email maxlength="254" placeholder="you@example.com"></label></div><label>What would you like help with?<select name="area" [(ngModel)]="form.area" required><option value="" disabled>Select an area</option><option>Flats &amp; property</option><option>Land negotiations</option><option>Alimony &amp; maintenance</option><option>Land disputes</option><option>Corporate deals</option><option>Bidding &amp; auctions</option><option>Salary &amp; career</option><option>Something else</option></select></label><label>A little context <span class="optional">OPTIONAL</span><textarea name="context" [(ngModel)]="form.context" rows="3" maxlength="2000" placeholder="A brief overview only—please don’t share sensitive details."></textarea></label><div class="form-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" [(ngModel)]="form.website" tabindex="-1" autocomplete="off"></label></div><button class="button button-dark submit-button" type="submit" [disabled]="!leadForm.valid || requestStatus === 'sending'">{{ requestStatus === 'sending' ? 'Sending…' : requestStatus === 'sent' ? 'Request sent ✓' : 'Request a private conversation' }} <span>↗︎</span></button><p class="form-legal">By submitting, you ask us to contact you about this enquiry. This does not create a client relationship. A secure channel for sensitive information can be agreed later.</p><p class="success-message" *ngIf="requestStatus === 'sent'" role="status">Thank you, {{ form.name }}. Your enquiry has been sent. We’ll be in touch.</p><p class="request-error" *ngIf="requestStatus === 'error'" role="alert">{{ requestError }} Please try again or contact us directly.</p></form></section>
    </main>
    <footer class="site-footer"><div class="footer-top"><a class="brand brand-footer" href="#top"><span class="brand-mark">N<span>.</span></span><span class="brand-name">the negotiator<small>INDEPENDENT REPRESENTATION</small></span></a><p>Better terms start<br>with someone in your corner.</p><a class="footer-top-link" href="#top">BACK TO TOP ↑</a></div><div class="footer-bottom"><span>© 2026 THE NEGOTIATOR</span><span>INDEPENDENT NEGOTIATION &amp; REPRESENTATION</span><span>MADE FOR YOUR SIDE.</span></div><p class="footer-disclaimer">We provide negotiation support, not legal, financial or real estate brokerage services. Specialist matters may require advice from qualified professionals.</p></footer>
  `,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  @ViewChild('serviceTrack') serviceTrack?: ElementRef<HTMLElement>;
  menuOpen = false;
  requestStatus: 'idle' | 'sending' | 'sent' | 'error' = 'idle';
  requestError = 'We couldn’t send your enquiry right now.';
  askingPrice = 1000000;
  finalPrice = 850000;
  form = { name: '', email: '', area: '', context: '', website: '' };

  get savings(): number { return Math.max(0, Number(this.askingPrice || 0) - Number(this.finalPrice || 0)); }
  get fee(): number { return this.savings * 0.2; }
  formatRupees(value: number): string { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value); }
  scrollServices(direction: number): void { this.serviceTrack?.nativeElement.scrollBy({ left: direction * this.serviceTrack.nativeElement.clientWidth * 0.78, behavior: 'smooth' }); }
  async submitRequest(): Promise<void> {
    this.requestStatus = 'sending';
    this.requestError = 'We couldn’t send your enquiry right now.';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.form)
      });
      if (!response.ok) throw new Error('Request was not accepted');
      this.requestStatus = 'sent';
    } catch {
      this.requestStatus = 'error';
    }
  }
}
