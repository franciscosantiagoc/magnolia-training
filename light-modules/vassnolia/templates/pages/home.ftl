<!DOCTYPE html>
<html lang="en">
<head>
    [@cms.page /]
    [#--<link rel="stylesheet" href="${ctx.contextPath!""}/.resources/vassnolia/webresources/css/bootstrap.min.css" />
    <script src="${ctx.contextPath!""}/.resources/vassnolia/webresources/css/bootstrap.min.js" ></script>--]
    
    [#-- Obtener site y luego el theme de manera segura --]
    [#assign site = sitefn.site()!]

    [#assign theme = sitefn.theme(site)!]
    <!-- DEBUG: THEME present? ${theme?has_content?string('yes','no')} -->
    <!-- DEBUG THEME QUALIFIED: ${theme.name!'(sin name)'} -->
    [#list theme.cssFiles as cssFile]
        <link rel="stylesheet" href="${cssFile.link}" media="${cssFile.media}" />
    [/#list]

    [#list theme.jsFiles as jsFile]
        <script src="${jsFile.link}"></script>
    [/#list]


</head>
<body>
    <main class="container mt-4">
        <div class="row">
            <div class="col">
                [@cms.area name="body" /]
            </div>
        </div>
        <div class="row">
            <div class="col-6"></div>
            <div class="col-6"></div>
        </div>
    </main>
</body>
</html>