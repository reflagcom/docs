---
description: >-
  How Reflag integrates with PostHog to query analytics based on feature access
  filters
---

# PostHog

With the PostHog integration, you can attach feature access properties to users and groups on PostHog. This will enable you to query analytics based on feature access filters.

### Get available features from Reflag

In this example, we're using the [@reflag/browser-sdk](../supported-languages/browser-sdk/):

```javascript
//init
const reflag = new ReflagBrowserSDK.ReflagClient({
  publishableKey: "pub_prod_5eS0G5hX4ZOpwoAw1CKTeP",
  user: {
    id: "u1234",
    name: "Rasmus Makwarth",
  },
});

await reflag.initialize();

// get flag values
const flags = reflag.getFlags();
```

This returns each flag's value for the current user:

```json
{
  "export-to-csv": true,
  ...
}
```

### Add as property on PostHog

We can forward all features or pick certain features and send access state to PostHog:

<pre class="language-tsx"><code class="lang-tsx"><strong>posthog.identify("u1234", {
</strong>  name: "Rasmus Makwarth",
  features: {
    "export-to-csv": true,
  },
});
</code></pre>

Which will look like this on PostHog:

<figure><img src="../.gitbook/assets/CleanShot 2025-01-09 at 9 .44.28@2x.png" alt=""><figcaption></figcaption></figure>

You may want to add the property to the user's group as well.
