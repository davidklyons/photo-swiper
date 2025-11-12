import { html, fixture, expect } from '@open-wc/testing';
import "../photo-swiper.js";

describe("PhotoSwiper test", () => {
  let element;
  beforeEach(async () => {
    element = await fixture(html`
      <photo-swiper
        title="title"
      ></photo-swiper>
    `);
  });

  it("basic will it blend", async () => {
    expect(element).to.exist;
  });

  it("passes the a11y audit", async () => {
    await expect(element).shadowDom.to.be.accessible();
  });
});
