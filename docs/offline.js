// Cache public static app shell only. User data remains in browser storage.
if("serviceWorker" in navigator && location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
