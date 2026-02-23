/**
 * Dynamic Remote Loading Helper
 *
 * Instead of declaring remotes statically in webpack.config.js (which causes
 * Webpack to load remoteEntry.js eagerly at startup), this helper loads
 * remote containers on-demand. This means if a remote is down, the error
 * is thrown inside React.lazy() where ErrorBoundary can catch it.
 */

function loadRemoteModule(url, scope, module) {
    return async () => {
        // 1. Load the remote's entry script
        await new Promise((resolve, reject) => {
            const element = document.head.querySelector(
                `script[src="${url}"]`
            );
            if (element) {
                resolve();
                return;
            }

            const script = document.createElement("script");
            script.src = url;
            script.type = "text/javascript";
            script.async = true;
            script.onload = resolve;
            script.onerror = () =>
                reject(new Error(`Failed to load remote: ${url}`));
            document.head.appendChild(script);
        });

        // 2. Initialize the remote container
        const container = window[scope];
        if (!container) {
            throw new Error(`Remote container "${scope}" not found at ${url}`);
        }

        await container.init(__webpack_share_scopes__.default);

        // 3. Get the module factory
        const factory = await container.get(module);
        return factory();
    };
}

export default loadRemoteModule;
