---
description: >-
  How Reflag integrates with Mixpanel to query analytics based on feature access
  filters
---

# Mixpanel

With the Mixpanel integration, you can attach feature access properties to users and groups on Mixpanel. This will enable you to query analytics based on feature access filters.

### Get available features from Reflag

In this example, we're using the [Browser SDK](../supported-languages/browser-sdk/):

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

### Add as property on Mixpanel

We can forward all features or pick certain features and send access state to Mixpanel. Here we send an array of features that the user has access to:

```javascript
mixpanel.identify("u1234");
mixpanel.people.set({
  $name: "Rasmus Makwarth",
  $features: ["export-to-csv"],
});
```

Which will look like this on Mixpanel:

<figure><img src="../.gitbook/assets/CleanShot 2025-01-09 at 11 .11.54@2x.png" alt=""><figcaption></figcaption></figure>

You may want to add the property to the user's group as well.
