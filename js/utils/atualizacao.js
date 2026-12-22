// Registra o Service Worker e avisa quando uma versão nova do app foi baixada.
// Carregado no <head> de todas as telas, antes dos outros scripts, para não perder o evento.
(function () {
    if (!('serviceWorker' in navigator)) return;

    // Na primeira visita ainda não há versão anterior, então não há o que avisar
    let tinhaVersaoAnterior = !!navigator.serviceWorker.controller;

    function mostrarAviso() {
        if (document.getElementById('avisoAtualizacao')) return;
        const aviso = document.createElement('button');
        aviso.id = 'avisoAtualizacao';
        aviso.type = 'button';
        aviso.setAttribute('role', 'status');
        aviso.textContent = '🔄 Nova versão disponível, toque para atualizar';
        // Só recarrega no toque, para não perder um lançamento que está sendo preenchido
        aviso.addEventListener('click', () => window.location.reload());
        document.body.appendChild(aviso);
    }

    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!tinhaVersaoAnterior) { tinhaVersaoAnterior = true; return; }
        if (document.body) mostrarAviso();
        else document.addEventListener('DOMContentLoaded', mostrarAviso);
    });

    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
            // Quem deixa o app aberto também recebe: procura versão nova ao voltar para ele
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible') reg.update().catch(() => {});
            });
        }).catch(err => console.log('SW falhou', err));
    });
})();
