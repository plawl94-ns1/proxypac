function FindProxyForURL(url, host) {

    // 1. Define all web addresses and IP ranges that SHOULD use your proxy
    if (
        // Specific domain patterns (matches site.com and subdomains like app.site.com)
        shExpMatch(host, "193.143.123.237") ||
        shExpMatch(host, "45.78.209.86") 
    ) {
        // Send traffic matching any condition above through your single proxy
        return "SOCKS5 127.0.0.1:1337; SOCKS 127.0.0.1:1337; DIRECT";
    }

    // 2. All other traffic bypasses the proxy and connects directly
    return "DIRECT";
}
