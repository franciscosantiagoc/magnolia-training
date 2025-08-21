<div class="banner-home jumbotron">
  <h1 class="display-4">${content.title!""}</h1>
  <p class="lead">${content.subtitle!""}</p>
  <div class="fs-6 text-secondary">${cmsfn.decode(content).description}</div>
  <p class="lead">
    [@cms.area name="anchor" /]
  </p>
</div>
