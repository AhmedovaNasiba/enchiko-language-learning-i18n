// app.js - обновленный
document.addEventListener('DOMContentLoaded', function() {
    // Устанавливаем data-app для Vuetify
    const appElement = document.getElementById('app');
    if (appElement && !appElement.hasAttribute('data-app')) {
        appElement.setAttribute('data-app', 'true');
    }
    
    // Создаем корневой экземпляр Vue с Vuex и i18n
    const app = new Vue({
        el: '#app',
        store: store,
        router: router,
        i18n: i18n,
        vuetify: new Vuetify({
            theme: {
                themes: {
                    light: {
                        primary: '#4A90E2',
                        secondary: '#50E3C2',
                        accent: '#F5A623',
                        error: '#FF5252',
                        info: '#2196F3',
                        success: '#4CAF50',
                        warning: '#FFC107'
                    }
                }
            }
        }),
        created() {
            this.$store.dispatch('loadState');
        },
        beforeDestroy() {
            this.$store.dispatch('saveState');
        }
    });
});