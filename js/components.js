// 导航栏与页脚的组件化注入
// 页面只需放置 <div id="navbar"></div> 和 <div id="footer"></div> 即可

(function() {
    // 导航栏 HTML 模板
    var navbarHTML =
        '<nav class="navbar">' +
        '    <ul>' +
        '        <li><a href="overview.html">幻想缘起</a></li>' +
        '        <li><a href="author.html">创世神主</a></li>' +
        '        <li><a href="history.html">东方简史</a></li>' +
        '        <li><a href="world.html">桃源秘境</a></li>' +
        '        <li><a href="characters.html">角色形象</a></li>' +
        '        <li><a href="culture.html">二次创作</a></li>' +
        '        <li><a href="resources.html">相关资源</a></li>' +
        '        <li><a href="thanks.html">网页作者</a></li>' +
        '    </ul>' +
        '</nav>';

    // 页脚 HTML 模板
    var footerHTML =
        '<div class="footer-container">' +
        '    <footer>' +
        '        <p>&copy; 2024 北京航空航天大学</p>' +
        '        <p>联系作者: <a href="mailto:cuichenglin2006@outlook.com">cuichenglin2006@outlook.com</a></p>' +
        '        <p>关注作者: <a href="https://thwiki.cc/%E7%94%A8%E6%88%B7:Erich%20Heinz%20Hartmann" target="_blank">THBWiki</a></p>' +
        '    </footer>' +
        '</div>';

    document.addEventListener('DOMContentLoaded', function() {
        // 注入导航栏
        var navbarEl = document.getElementById('navbar');
        if (navbarEl) {
            navbarEl.innerHTML = navbarHTML;

            // 高亮当前页面
            var currentPage = window.location.pathname.split('/').pop() || 'index.html';
            var links = navbarEl.querySelectorAll('a');
            for (var i = 0; i < links.length; i++) {
                if (links[i].getAttribute('href') === currentPage) {
                    links[i].classList.add('active');
                }
            }
        }

        // 注入页脚
        var footerEl = document.getElementById('footer');
        if (footerEl) {
            footerEl.innerHTML = footerHTML;
        }
    });
})();
