export function HeroShowcase() {
  return (
    <div className="hero-showcase">
      <article className="device-card device-card--poster">
        <div className="opera-mosaic">
          <div className="opera-mosaic__tile opera-mosaic__tile--crimson">
            <span>旦</span>
          </div>
          <div className="opera-mosaic__tile opera-mosaic__tile--cream">
            <span>扇</span>
          </div>
          <div className="opera-mosaic__tile opera-mosaic__tile--ink">
            <span>盔</span>
          </div>
          <div className="opera-mosaic__tile opera-mosaic__tile--gold">
            <span>鼓</span>
          </div>
          <div className="opera-mosaic__tile opera-mosaic__tile--mint">
            <span>袖</span>
          </div>
          <div className="opera-mosaic__tile opera-mosaic__tile--jade opera-mosaic__tile--wide">
            <span>戏</span>
          </div>
          <div className="opera-mosaic__tile opera-mosaic__tile--cream">
            <span>簪</span>
          </div>
          <div className="opera-mosaic__tile opera-mosaic__tile--sage">
            <span>靴</span>
          </div>
        </div>
        <div className="device-card__copy">
          <h3>Magical Opera</h3>
          <p>让古老唱腔用更轻、更精致、更现代的方式重新登场。</p>
          <span className="device-card__cta">Get Started</span>
        </div>
      </article>

      <article className="device-card device-card--app">
        <div className="mini-app">
          <div className="mini-app__header">
            <strong>Discover</strong>
            <span />
          </div>
          <div className="mini-app__search">Search opera, role, aria</div>
          <div className="mini-app__chips">
            <span>行当</span>
            <span>名段</span>
            <span>身段</span>
          </div>
          <div className="mini-app__banner">
            <small>今日开场</small>
            <strong>名段导览</strong>
            <p>先从《贵妃醉酒》入戏</p>
          </div>
          <div className="mini-app__products">
            <div className="mini-product">
              <div className="mini-product__visual mini-product__visual--fan" />
              <strong>贵妃醉酒</strong>
              <small>青衣入门</small>
            </div>
            <div className="mini-product">
              <div className="mini-product__visual mini-product__visual--mask" />
              <strong>武家坡</strong>
              <small>热点唱段</small>
            </div>
            <div className="mini-product">
              <div className="mini-product__visual mini-product__visual--sleeve" />
              <strong>水袖</strong>
              <small>程式导览</small>
            </div>
            <div className="mini-product">
              <div className="mini-product__visual mini-product__visual--crown" />
              <strong>穆桂英</strong>
              <small>扮相图鉴</small>
            </div>
          </div>
          <div className="mini-app__nav">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </article>
    </div>
  );
}
