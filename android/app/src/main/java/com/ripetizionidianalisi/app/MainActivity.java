package com.ripetizionidianalisi.app;

import android.app.DownloadManager;
import android.content.Context;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.URLUtil;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import static android.webkit.WebViewClient.ERROR_CONNECT;
import static android.webkit.WebViewClient.ERROR_HOST_LOOKUP;
import static android.webkit.WebViewClient.ERROR_IO;
import static android.webkit.WebViewClient.ERROR_TIMEOUT;
import android.widget.Toast;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;

/**
 * L'app mostra il sito ripetizionidianalisi.com dentro una WebView (Capacitor).
 * Qui stanno le sole aggiunte al comportamento di serie:
 * margini sotto le barre di sistema, pagina «Connessione assente», scaricamento dei PDF.
 */
public class MainActivity extends BridgeActivity {

    private static final String PAGINA_SENZA_RETE = "senza-rete.html";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        margini();
        if (bridge == null) return;
        collegamenti();
        scaricamenti();
    }

    /**
     * Il sito non riserva spazio alla barra di stato: il contenuto resta fra le barre di sistema
     * (e sopra la tastiera), e dietro le barre si vede il fondo del sito con le icone scure.
     * In capacitor.config.json la gestione dei margini di Capacitor è spenta (SystemBars.insetsHandling = disable).
     */
    private void margini() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        View decor = getWindow().getDecorView();
        ViewCompat.setOnApplyWindowInsetsListener(decor, (v, insets) -> {
            Insets barre = insets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            Insets tastiera = insets.getInsets(WindowInsetsCompat.Type.ime());
            boolean tastieraAperta = insets.isVisible(WindowInsetsCompat.Type.ime());
            v.setPadding(barre.left, barre.top, barre.right, tastieraAperta ? Math.max(tastiera.bottom, barre.bottom) : barre.bottom);
            return new WindowInsetsCompat.Builder(insets)
                .setInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout(), Insets.NONE)
                .setInsets(WindowInsetsCompat.Type.ime(), Insets.NONE)
                .build();
        });
        WindowInsetsControllerCompat barre = WindowCompat.getInsetsController(getWindow(), decor);
        barre.setAppearanceLightStatusBars(true);
        barre.setAppearanceLightNavigationBars(true);
        ViewCompat.requestApplyInsets(decor);
    }

    /**
     * Senza rete compare la pagina locale «Connessione assente», che riprova la pagina richiesta.
     * Gli errori del sito (pagina non trovata, accesso negato) restano quelli del sito.
     */
    private void collegamenti() {
        final String senzaRete = bridge.getScheme() + "://" + bridge.getHost() + "/" + PAGINA_SENZA_RETE;
        bridge.setWebViewClient(
            new BridgeWebViewClient(bridge) {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    // I riquadri incorporati (iframe) restano nella pagina; i link verso altri siti si aprono nel browser.
                    if (!request.isForMainFrame()) return false;
                    return super.shouldOverrideUrlLoading(view, request);
                }

                @Override
                public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                    super.onReceivedError(view, request, error);
                    if (!request.isForMainFrame() || !erroreDiRete(error)) return;
                    String richiesta = request.getUrl().toString();
                    if (richiesta.startsWith(senzaRete)) return;
                    view.loadUrl(senzaRete + "?u=" + Uri.encode(richiesta));
                }
            }
        );
    }

    private static boolean erroreDiRete(WebResourceError error) {
        int codice = error.getErrorCode();
        if (
            codice == ERROR_HOST_LOOKUP || codice == ERROR_CONNECT || codice == ERROR_TIMEOUT || codice == ERROR_IO
        ) return true;
        CharSequence testo = error.getDescription();
        return testo != null && testo.toString().contains("INTERNET_DISCONNECTED");
    }

    /**
     * La WebView da sola non scarica i file: i PDF (formulari, post) vanno nella cartella Download del telefono,
     * con la sessione dello studente, perché il sito li consegna solo a chi ha fatto l'accesso.
     */
    private void scaricamenti() {
        bridge
            .getWebView()
            .setDownloadListener((url, userAgent, contentDisposition, mimeType, contentLength) -> {
                if (url == null || !(url.startsWith("https://") || url.startsWith("http://"))) return;
                try {
                    String nome = URLUtil.guessFileName(url, contentDisposition, mimeType);
                    DownloadManager.Request richiesta = new DownloadManager.Request(Uri.parse(url));
                    String cookie = CookieManager.getInstance().getCookie(url);
                    if (cookie != null) richiesta.addRequestHeader("Cookie", cookie);
                    if (userAgent != null) richiesta.addRequestHeader("User-Agent", userAgent);
                    if (mimeType != null) richiesta.setMimeType(mimeType);
                    richiesta.setTitle(nome);
                    richiesta.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                    richiesta.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, nome);
                    DownloadManager gestore = (DownloadManager) getSystemService(Context.DOWNLOAD_SERVICE);
                    gestore.enqueue(richiesta);
                    Toast.makeText(this, getString(R.string.scaricamento_avviato, nome), Toast.LENGTH_LONG).show();
                } catch (Exception e) {
                    Toast.makeText(this, R.string.scaricamento_fallito, Toast.LENGTH_LONG).show();
                }
            });
    }
}
