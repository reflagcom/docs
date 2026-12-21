---
layout:
  visible: true
title:
  visible: true
description:
  visible: false
tableOfContents:
  visible: true
outline:
  visible: true
pagination:
  visible: true
---

# @reflag/management-sdk <a href="#reflagmanagement-sdk" id="reflagmanagement-sdk"></a>

## Classes <a href="#classes" id="classes"></a>

### Api <a href="#api" id="api"></a>

DefaultApi - interface

 DefaultApiInterface

#### Extends <a href="#extends" id="extends"></a>

- [`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi)

### Constructors <a href="#constructors" id="constructors"></a>

### new Api() <a href="#new-api" id="new-api"></a>

```ts
new Api(config?: ConfigurationParameters): Api
```

###### Parameters <a href="#parameters" id="parameters"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`config`?

</td>
<td>

[`ConfigurationParameters`](../../../api/management-sdk/globals.md#configurationparameters)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns" id="returns"></a>

[`Api`](../../../api/management-sdk/globals.md#api)

###### Overrides <a href="#overrides" id="overrides"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`constructor`](../../../api/management-sdk/globals.md#constructors)

#### Properties <a href="#properties" id="properties"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="configuration"></a> `configuration`

</td>
<td>

`protected`

</td>
<td>

[`Configuration`](../../../api/management-sdk/globals.md#configuration)

</td>
<td>

`DefaultConfig`

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods" id="methods"></a>

### createFlag() <a href="#createflag" id="createflag"></a>

```ts
createFlag(requestParameters: CreateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<CreateFlag200Response>
```

Create a new flag in the application. Returns the created flag and the resulting flag-state version for every environment.
Create a flag

###### Parameters <a href="#parameters-1" id="parameters-1"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`CreateFlagOperationRequest`](../../../api/management-sdk/globals.md#createflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-1" id="returns-1"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>

###### Inherited from <a href="#inherited-from" id="inherited-from"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`createFlag`](../../../api/management-sdk/globals.md#createflag)

### createFlagRaw() <a href="#createflagraw" id="createflagraw"></a>

```ts
createFlagRaw(requestParameters: CreateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<CreateFlag200Response>>
```

Create a new flag in the application. Returns the created flag and the resulting flag-state version for every environment.
Create a flag

###### Parameters <a href="#parameters-2" id="parameters-2"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`CreateFlagOperationRequest`](../../../api/management-sdk/globals.md#createflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-2" id="returns-2"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>\>

###### Inherited from <a href="#inherited-from-1" id="inherited-from-1"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`createFlagRaw`](../../../api/management-sdk/globals.md#createflagraw)

### deleteCompany() <a href="#deletecompany" id="deletecompany"></a>

```ts
deleteCompany(requestParameters: DeleteCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<object>
```

Synchronously delete a company and its related data from an environment. Requires the `write:entities` API key scope or admin member access. By default, users that belong only to this company are also deleted; set `deleteUsers` to false to preserve them. Users that belong to other companies are always preserved.
Delete a company

###### Parameters <a href="#parameters-3" id="parameters-3"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteCompanyOperationRequest`](../../../api/management-sdk/globals.md#deletecompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-3" id="returns-3"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`object`\>

###### Inherited from <a href="#inherited-from-2" id="inherited-from-2"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`deleteCompany`](../../../api/management-sdk/globals.md#deletecompany)

### deleteCompanyRaw() <a href="#deletecompanyraw" id="deletecompanyraw"></a>

```ts
deleteCompanyRaw(requestParameters: DeleteCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<object>>
```

Synchronously delete a company and its related data from an environment. Requires the `write:entities` API key scope or admin member access. By default, users that belong only to this company are also deleted; set `deleteUsers` to false to preserve them. Users that belong to other companies are always preserved.
Delete a company

###### Parameters <a href="#parameters-4" id="parameters-4"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteCompanyOperationRequest`](../../../api/management-sdk/globals.md#deletecompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-4" id="returns-4"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<`object`\>\>

###### Inherited from <a href="#inherited-from-3" id="inherited-from-3"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`deleteCompanyRaw`](../../../api/management-sdk/globals.md#deletecompanyraw)

### deleteUser() <a href="#deleteuser" id="deleteuser"></a>

```ts
deleteUser(requestParameters: DeleteUserRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<object>
```

Synchronously delete a user and its related data, including company memberships, from an environment. Requires the `write:entities` API key scope or admin member access.
Delete a user

###### Parameters <a href="#parameters-5" id="parameters-5"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteUserRequest`](../../../api/management-sdk/globals.md#deleteuserrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-5" id="returns-5"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`object`\>

###### Inherited from <a href="#inherited-from-4" id="inherited-from-4"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`deleteUser`](../../../api/management-sdk/globals.md#deleteuser)

### deleteUserRaw() <a href="#deleteuserraw" id="deleteuserraw"></a>

```ts
deleteUserRaw(requestParameters: DeleteUserRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<object>>
```

Synchronously delete a user and its related data, including company memberships, from an environment. Requires the `write:entities` API key scope or admin member access.
Delete a user

###### Parameters <a href="#parameters-6" id="parameters-6"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteUserRequest`](../../../api/management-sdk/globals.md#deleteuserrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-6" id="returns-6"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<`object`\>\>

###### Inherited from <a href="#inherited-from-5" id="inherited-from-5"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`deleteUserRaw`](../../../api/management-sdk/globals.md#deleteuserraw)

### getApp() <a href="#getapp" id="getapp"></a>

```ts
getApp(requestParameters: GetAppRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<App>
```

Retrieve a specific application by its identifier
Get details of an application

###### Parameters <a href="#parameters-7" id="parameters-7"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetAppRequest`](../../../api/management-sdk/globals.md#getapprequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-7" id="returns-7"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`App`](../../../api/management-sdk/globals.md#app)\>

###### Inherited from <a href="#inherited-from-6" id="inherited-from-6"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getApp`](../../../api/management-sdk/globals.md#getapp)

### getAppRaw() <a href="#getappraw" id="getappraw"></a>

```ts
getAppRaw(requestParameters: GetAppRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<App>>
```

Retrieve a specific application by its identifier
Get details of an application

###### Parameters <a href="#parameters-8" id="parameters-8"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetAppRequest`](../../../api/management-sdk/globals.md#getapprequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-8" id="returns-8"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`App`](../../../api/management-sdk/globals.md#app)\>\>

###### Inherited from <a href="#inherited-from-7" id="inherited-from-7"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getAppRaw`](../../../api/management-sdk/globals.md#getappraw)

### getCompanyFlags() <a href="#getcompanyflags" id="getcompanyflags"></a>

```ts
getCompanyFlags(requestParameters: GetCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EntityFlagsResponse>
```

Retrieve flags evaluated with current runtime rules and the company\'s stored attributes. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No user or other/request context is supplied; stored attributes may differ from a live SDK request.
Get flags for a company

###### Parameters <a href="#parameters-9" id="parameters-9"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetCompanyFlagsRequest`](../../../api/management-sdk/globals.md#getcompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-9" id="returns-9"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>

###### Inherited from <a href="#inherited-from-8" id="inherited-from-8"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getCompanyFlags`](../../../api/management-sdk/globals.md#getcompanyflags)

### getCompanyFlagsRaw() <a href="#getcompanyflagsraw" id="getcompanyflagsraw"></a>

```ts
getCompanyFlagsRaw(requestParameters: GetCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EntityFlagsResponse>>
```

Retrieve flags evaluated with current runtime rules and the company\'s stored attributes. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No user or other/request context is supplied; stored attributes may differ from a live SDK request.
Get flags for a company

###### Parameters <a href="#parameters-10" id="parameters-10"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetCompanyFlagsRequest`](../../../api/management-sdk/globals.md#getcompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-10" id="returns-10"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>\>

###### Inherited from <a href="#inherited-from-9" id="inherited-from-9"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getCompanyFlagsRaw`](../../../api/management-sdk/globals.md#getcompanyflagsraw)

### getEnvironment() <a href="#getenvironment" id="getenvironment"></a>

```ts
getEnvironment(requestParameters: GetEnvironmentRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<Environment>
```

Retrieve details for a specific environment
Get environment details

###### Parameters <a href="#parameters-11" id="parameters-11"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetEnvironmentRequest`](../../../api/management-sdk/globals.md#getenvironmentrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-11" id="returns-11"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Environment`](../../../api/management-sdk/globals.md#environment)\>

###### Inherited from <a href="#inherited-from-10" id="inherited-from-10"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getEnvironment`](../../../api/management-sdk/globals.md#getenvironment)

### getEnvironmentRaw() <a href="#getenvironmentraw" id="getenvironmentraw"></a>

```ts
getEnvironmentRaw(requestParameters: GetEnvironmentRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<Environment>>
```

Retrieve details for a specific environment
Get environment details

###### Parameters <a href="#parameters-12" id="parameters-12"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetEnvironmentRequest`](../../../api/management-sdk/globals.md#getenvironmentrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-12" id="returns-12"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`Environment`](../../../api/management-sdk/globals.md#environment)\>\>

###### Inherited from <a href="#inherited-from-11" id="inherited-from-11"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getEnvironmentRaw`](../../../api/management-sdk/globals.md#getenvironmentraw)

### getFlagTargeting() <a href="#getflagtargeting" id="getflagtargeting"></a>

```ts
getFlagTargeting(requestParameters: GetFlagTargetingRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<FlagTargeting>
```

Read a Boolean flag\'s authored targeting mode, saved explicit assignments, and compiled runtime enable rules. Requires `read`. Saved targets may remain configured while No one disables all effective rules. Version, mode, assignments, and effective rules come from one configuration snapshot. This does not guarantee SDK propagation or replay a live evaluation context.
Get flag targeting for an environment

###### Parameters <a href="#parameters-13" id="parameters-13"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetFlagTargetingRequest`](../../../api/management-sdk/globals.md#getflagtargetingrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-13" id="returns-13"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)\>

###### Inherited from <a href="#inherited-from-12" id="inherited-from-12"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getFlagTargeting`](../../../api/management-sdk/globals.md#getflagtargeting)

### getFlagTargetingRaw() <a href="#getflagtargetingraw" id="getflagtargetingraw"></a>

```ts
getFlagTargetingRaw(requestParameters: GetFlagTargetingRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<FlagTargeting>>
```

Read a Boolean flag\'s authored targeting mode, saved explicit assignments, and compiled runtime enable rules. Requires `read`. Saved targets may remain configured while No one disables all effective rules. Version, mode, assignments, and effective rules come from one configuration snapshot. This does not guarantee SDK propagation or replay a live evaluation context.
Get flag targeting for an environment

###### Parameters <a href="#parameters-14" id="parameters-14"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetFlagTargetingRequest`](../../../api/management-sdk/globals.md#getflagtargetingrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-14" id="returns-14"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)\>\>

###### Inherited from <a href="#inherited-from-13" id="inherited-from-13"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getFlagTargetingRaw`](../../../api/management-sdk/globals.md#getflagtargetingraw)

### getUserFlags() <a href="#getuserflags" id="getuserflags"></a>

```ts
getUserFlags(requestParameters: GetUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EntityFlagsResponse>
```

Retrieve flags evaluated with current runtime rules and stored user attributes, also checking each stored company membership separately. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No other/request context is supplied; this is not a replay of a single live SDK request.
Get flags for a user

###### Parameters <a href="#parameters-15" id="parameters-15"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetUserFlagsRequest`](../../../api/management-sdk/globals.md#getuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-15" id="returns-15"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>

###### Inherited from <a href="#inherited-from-14" id="inherited-from-14"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getUserFlags`](../../../api/management-sdk/globals.md#getuserflags)

### getUserFlagsRaw() <a href="#getuserflagsraw" id="getuserflagsraw"></a>

```ts
getUserFlagsRaw(requestParameters: GetUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EntityFlagsResponse>>
```

Retrieve flags evaluated with current runtime rules and stored user attributes, also checking each stored company membership separately. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No other/request context is supplied; this is not a replay of a single live SDK request.
Get flags for a user

###### Parameters <a href="#parameters-16" id="parameters-16"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetUserFlagsRequest`](../../../api/management-sdk/globals.md#getuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-16" id="returns-16"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>\>

###### Inherited from <a href="#inherited-from-15" id="inherited-from-15"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`getUserFlagsRaw`](../../../api/management-sdk/globals.md#getuserflagsraw)

### isJsonMime() <a href="#isjsonmime" id="isjsonmime"></a>

```ts
protected isJsonMime(mime: undefined | null | string): boolean
```

Check if the given MIME is a JSON MIME.
JSON MIME examples:
  application/json
  application/json; charset=UTF8
  APPLICATION/JSON
  application/vnd.company+json

###### Parameters <a href="#parameters-17" id="parameters-17"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`mime`

</td>
<td>

`undefined` \| `null` \| `string`

</td>
<td>

MIME (Multipurpose Internet Mail Extensions)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-17" id="returns-17"></a>

`boolean`

True if the given MIME is JSON, false otherwise.

###### Inherited from <a href="#inherited-from-16" id="inherited-from-16"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`isJsonMime`](../../../api/management-sdk/globals.md#isjsonmime)

### listApps() <a href="#listapps" id="listapps"></a>

```ts
listApps(requestParameters: ListAppsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<AppHeaderCollection>
```

Retrieve all accessible applications
List of applications

###### Parameters <a href="#parameters-18" id="parameters-18"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListAppsRequest`](../../../api/management-sdk/globals.md#listappsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-18" id="returns-18"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)\>

###### Inherited from <a href="#inherited-from-17" id="inherited-from-17"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`listApps`](../../../api/management-sdk/globals.md#listapps)

### listAppsRaw() <a href="#listappsraw" id="listappsraw"></a>

```ts
listAppsRaw(requestParameters: ListAppsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<AppHeaderCollection>>
```

Retrieve all accessible applications
List of applications

###### Parameters <a href="#parameters-19" id="parameters-19"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListAppsRequest`](../../../api/management-sdk/globals.md#listappsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-19" id="returns-19"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)\>\>

###### Inherited from <a href="#inherited-from-18" id="inherited-from-18"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`listAppsRaw`](../../../api/management-sdk/globals.md#listappsraw)

### listEnvironments() <a href="#listenvironments" id="listenvironments"></a>

```ts
listEnvironments(requestParameters: ListEnvironmentsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EnvironmentHeaderCollection>
```

Retrieve all environments for a specific application
List environments for application

###### Parameters <a href="#parameters-20" id="parameters-20"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListEnvironmentsRequest`](../../../api/management-sdk/globals.md#listenvironmentsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-20" id="returns-20"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)\>

###### Inherited from <a href="#inherited-from-19" id="inherited-from-19"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`listEnvironments`](../../../api/management-sdk/globals.md#listenvironments)

### listEnvironmentsRaw() <a href="#listenvironmentsraw" id="listenvironmentsraw"></a>

```ts
listEnvironmentsRaw(requestParameters: ListEnvironmentsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EnvironmentHeaderCollection>>
```

Retrieve all environments for a specific application
List environments for application

###### Parameters <a href="#parameters-21" id="parameters-21"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListEnvironmentsRequest`](../../../api/management-sdk/globals.md#listenvironmentsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-21" id="returns-21"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)\>\>

###### Inherited from <a href="#inherited-from-20" id="inherited-from-20"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`listEnvironmentsRaw`](../../../api/management-sdk/globals.md#listenvironmentsraw)

### listFlags() <a href="#listflags" id="listflags"></a>

```ts
listFlags(requestParameters: ListFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<FlagHeaderCollection>
```

Retrieve all flags for a specific application
List flags for application

###### Parameters <a href="#parameters-22" id="parameters-22"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListFlagsRequest`](../../../api/management-sdk/globals.md#listflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-22" id="returns-22"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)\>

###### Inherited from <a href="#inherited-from-21" id="inherited-from-21"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`listFlags`](../../../api/management-sdk/globals.md#listflags)

### listFlagsRaw() <a href="#listflagsraw" id="listflagsraw"></a>

```ts
listFlagsRaw(requestParameters: ListFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<FlagHeaderCollection>>
```

Retrieve all flags for a specific application
List flags for application

###### Parameters <a href="#parameters-23" id="parameters-23"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListFlagsRequest`](../../../api/management-sdk/globals.md#listflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-23" id="returns-23"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)\>\>

###### Inherited from <a href="#inherited-from-22" id="inherited-from-22"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`listFlagsRaw`](../../../api/management-sdk/globals.md#listflagsraw)

### request() <a href="#request" id="request"></a>

```ts
protected request(context: RequestOpts, initOverrides?: RequestInit | InitOverrideFunction): Promise<Response>
```

###### Parameters <a href="#parameters-24" id="parameters-24"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`context`

</td>
<td>

[`RequestOpts`](../../../api/management-sdk/globals.md#requestopts)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-24" id="returns-24"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

###### Overrides <a href="#overrides-1" id="overrides-1"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`request`](../../../api/management-sdk/globals.md#request)

### updateCompanyFlags() <a href="#updatecompanyflags" id="updatecompanyflags"></a>

```ts
updateCompanyFlags(requestParameters: UpdateCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpdateEntityFlagsResponse>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a company in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a company

###### Parameters <a href="#parameters-25" id="parameters-25"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateCompanyFlagsRequest`](../../../api/management-sdk/globals.md#updatecompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-25" id="returns-25"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>

###### Inherited from <a href="#inherited-from-23" id="inherited-from-23"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`updateCompanyFlags`](../../../api/management-sdk/globals.md#updatecompanyflags)

### updateCompanyFlagsRaw() <a href="#updatecompanyflagsraw" id="updatecompanyflagsraw"></a>

```ts
updateCompanyFlagsRaw(requestParameters: UpdateCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpdateEntityFlagsResponse>>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a company in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a company

###### Parameters <a href="#parameters-26" id="parameters-26"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateCompanyFlagsRequest`](../../../api/management-sdk/globals.md#updatecompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-26" id="returns-26"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>\>

###### Inherited from <a href="#inherited-from-24" id="inherited-from-24"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`updateCompanyFlagsRaw`](../../../api/management-sdk/globals.md#updatecompanyflagsraw)

### updateFlag() <a href="#updateflag" id="updateflag"></a>

```ts
updateFlag(requestParameters: UpdateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<CreateFlag200Response>
```

Supply exactly one of `flagId` or `flagKey` and at least one field to update. Keys are case-sensitive and scoped to the app. Omitted fields are unchanged. All changes are atomic.  `write:flag` allows `name`, `description`, `ownerUserId`, `ownerEmail` and `permanent`. `write:flag:targeting` allows `isArchived`, `secret`, `optInEnabled`, `stageId` and `targeting`. Every supplied field requires its scope, even for unchanged values. Mixed updates require both scopes.  Set `optInEnabled` to true or false on a public Boolean flag to toggle end-user opt-in across all environments, including production. This does not change targeting modes. Opt-ins stay inactive where targeting is `none`. Disabling preserves memberships; re-enabling restores their effect. A flag cannot be both secret and opt-in enabled.  For an active Boolean flag, set `targeting.mode` to `everyone` or `none` in `targeting.envId`. Saved targets, rules and opt-ins are preserved. Stage and visibility changes affect all environments, including production. Changing stage does not apply its targeting template. Archive or unarchive separately from targeting changes.  Omit `targeting.expectedVersion` to apply the mode to the latest configuration, or pass the version from `getFlagTargeting` to reject concurrent edits. The response includes the current flag-state version for each environment, not the targeting version.
Update a flag

###### Parameters <a href="#parameters-27" id="parameters-27"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateFlagOperationRequest`](../../../api/management-sdk/globals.md#updateflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-27" id="returns-27"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>

###### Inherited from <a href="#inherited-from-25" id="inherited-from-25"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`updateFlag`](../../../api/management-sdk/globals.md#updateflag)

### updateFlagRaw() <a href="#updateflagraw" id="updateflagraw"></a>

```ts
updateFlagRaw(requestParameters: UpdateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<CreateFlag200Response>>
```

Supply exactly one of `flagId` or `flagKey` and at least one field to update. Keys are case-sensitive and scoped to the app. Omitted fields are unchanged. All changes are atomic.  `write:flag` allows `name`, `description`, `ownerUserId`, `ownerEmail` and `permanent`. `write:flag:targeting` allows `isArchived`, `secret`, `optInEnabled`, `stageId` and `targeting`. Every supplied field requires its scope, even for unchanged values. Mixed updates require both scopes.  Set `optInEnabled` to true or false on a public Boolean flag to toggle end-user opt-in across all environments, including production. This does not change targeting modes. Opt-ins stay inactive where targeting is `none`. Disabling preserves memberships; re-enabling restores their effect. A flag cannot be both secret and opt-in enabled.  For an active Boolean flag, set `targeting.mode` to `everyone` or `none` in `targeting.envId`. Saved targets, rules and opt-ins are preserved. Stage and visibility changes affect all environments, including production. Changing stage does not apply its targeting template. Archive or unarchive separately from targeting changes.  Omit `targeting.expectedVersion` to apply the mode to the latest configuration, or pass the version from `getFlagTargeting` to reject concurrent edits. The response includes the current flag-state version for each environment, not the targeting version.
Update a flag

###### Parameters <a href="#parameters-28" id="parameters-28"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateFlagOperationRequest`](../../../api/management-sdk/globals.md#updateflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-28" id="returns-28"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>\>

###### Inherited from <a href="#inherited-from-26" id="inherited-from-26"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`updateFlagRaw`](../../../api/management-sdk/globals.md#updateflagraw)

### updateUserFlags() <a href="#updateuserflags" id="updateuserflags"></a>

```ts
updateUserFlags(requestParameters: UpdateUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpdateEntityFlagsResponse>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a user in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a user

###### Parameters <a href="#parameters-29" id="parameters-29"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateUserFlagsRequest`](../../../api/management-sdk/globals.md#updateuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-29" id="returns-29"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>

###### Inherited from <a href="#inherited-from-27" id="inherited-from-27"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`updateUserFlags`](../../../api/management-sdk/globals.md#updateuserflags)

### updateUserFlagsRaw() <a href="#updateuserflagsraw" id="updateuserflagsraw"></a>

```ts
updateUserFlagsRaw(requestParameters: UpdateUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpdateEntityFlagsResponse>>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a user in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a user

###### Parameters <a href="#parameters-30" id="parameters-30"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateUserFlagsRequest`](../../../api/management-sdk/globals.md#updateuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-30" id="returns-30"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>\>

###### Inherited from <a href="#inherited-from-28" id="inherited-from-28"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`updateUserFlagsRaw`](../../../api/management-sdk/globals.md#updateuserflagsraw)

### upsertCompany() <a href="#upsertcompany" id="upsertcompany"></a>

```ts
upsertCompany(requestParameters: UpsertCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpsertCompany200Response>
```

Synchronously create or update a company in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name and avatar attributes also update the corresponding company fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New companies may omit all fields. When this request succeeds, a subsequent company targeting request can read the company. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a company

###### Parameters <a href="#parameters-31" id="parameters-31"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertCompanyOperationRequest`](../../../api/management-sdk/globals.md#upsertcompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-31" id="returns-31"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)\>

###### Inherited from <a href="#inherited-from-29" id="inherited-from-29"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`upsertCompany`](../../../api/management-sdk/globals.md#upsertcompany)

### upsertCompanyRaw() <a href="#upsertcompanyraw" id="upsertcompanyraw"></a>

```ts
upsertCompanyRaw(requestParameters: UpsertCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpsertCompany200Response>>
```

Synchronously create or update a company in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name and avatar attributes also update the corresponding company fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New companies may omit all fields. When this request succeeds, a subsequent company targeting request can read the company. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a company

###### Parameters <a href="#parameters-32" id="parameters-32"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertCompanyOperationRequest`](../../../api/management-sdk/globals.md#upsertcompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-32" id="returns-32"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)\>\>

###### Inherited from <a href="#inherited-from-30" id="inherited-from-30"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`upsertCompanyRaw`](../../../api/management-sdk/globals.md#upsertcompanyraw)

### upsertUser() <a href="#upsertuser" id="upsertuser"></a>

```ts
upsertUser(requestParameters: UpsertUserOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpsertUser200Response>
```

Synchronously create or update a user in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name, email, and avatar attributes also update the corresponding user fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New users may omit all fields. When this request succeeds, a subsequent user targeting request can read the user. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a user

###### Parameters <a href="#parameters-33" id="parameters-33"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertUserOperationRequest`](../../../api/management-sdk/globals.md#upsertuseroperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-33" id="returns-33"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)\>

###### Inherited from <a href="#inherited-from-31" id="inherited-from-31"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`upsertUser`](../../../api/management-sdk/globals.md#upsertuser)

### upsertUserRaw() <a href="#upsertuserraw" id="upsertuserraw"></a>

```ts
upsertUserRaw(requestParameters: UpsertUserOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpsertUser200Response>>
```

Synchronously create or update a user in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name, email, and avatar attributes also update the corresponding user fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New users may omit all fields. When this request succeeds, a subsequent user targeting request can read the user. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a user

###### Parameters <a href="#parameters-34" id="parameters-34"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertUserOperationRequest`](../../../api/management-sdk/globals.md#upsertuseroperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-34" id="returns-34"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)\>\>

###### Inherited from <a href="#inherited-from-32" id="inherited-from-32"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`upsertUserRaw`](../../../api/management-sdk/globals.md#upsertuserraw)

### withMiddleware() <a href="#withmiddleware" id="withmiddleware"></a>

```ts
withMiddleware<T>(this: T, ...middlewares: Middleware[]): T
```

###### Type Parameters <a href="#type-parameters" id="type-parameters"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-35" id="parameters-35"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`middlewares`

</td>
<td>

[`Middleware`](../../../api/management-sdk/globals.md#middleware)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-35" id="returns-35"></a>

`T`

###### Inherited from <a href="#inherited-from-33" id="inherited-from-33"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`withMiddleware`](../../../api/management-sdk/globals.md#withmiddleware)

### withPostMiddleware() <a href="#withpostmiddleware" id="withpostmiddleware"></a>

```ts
withPostMiddleware<T>(this: T, ...postMiddlewares: (
  | undefined
  | (context: ResponseContext) => Promise<
  | void
  | Response>)[]): T
```

###### Type Parameters <a href="#type-parameters-1" id="type-parameters-1"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-36" id="parameters-36"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`postMiddlewares`

</td>
<td>

( \| `undefined` \| (`context`: [`ResponseContext`](../../../api/management-sdk/globals.md#responsecontext)) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\< \| `void` \| [`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-36" id="returns-36"></a>

`T`

###### Inherited from <a href="#inherited-from-34" id="inherited-from-34"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`withPostMiddleware`](../../../api/management-sdk/globals.md#withpostmiddleware)

### withPreMiddleware() <a href="#withpremiddleware" id="withpremiddleware"></a>

```ts
withPreMiddleware<T>(this: T, ...preMiddlewares: (
  | undefined
  | (context: RequestContext) => Promise<void | FetchParams>)[]): T
```

###### Type Parameters <a href="#type-parameters-2" id="type-parameters-2"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-37" id="parameters-37"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`preMiddlewares`

</td>
<td>

( \| `undefined` \| (`context`: [`RequestContext`](../../../api/management-sdk/globals.md#requestcontext)) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void` \| [`FetchParams`](../../../api/management-sdk/globals.md#fetchparams)\>)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-37" id="returns-37"></a>

`T`

###### Inherited from <a href="#inherited-from-35" id="inherited-from-35"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi).[`withPreMiddleware`](../../../api/management-sdk/globals.md#withpremiddleware)

***

### BaseAPI <a href="#baseapi" id="baseapi"></a>

This is the base class for all generated API classes.

#### Extended by <a href="#extended-by" id="extended-by"></a>

- [`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi)

#### Constructors <a href="#constructors-1" id="constructors-1"></a>

### new BaseAPI() <a href="#new-baseapi" id="new-baseapi"></a>

```ts
new BaseAPI(configuration: Configuration): BaseAPI
```

###### Parameters <a href="#parameters-38" id="parameters-38"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`configuration`

</td>
<td>

[`Configuration`](../../../api/management-sdk/globals.md#configuration)

</td>
<td>

`DefaultConfig`

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-38" id="returns-38"></a>

[`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

#### Properties <a href="#properties-1" id="properties-1"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="configuration-1"></a> `configuration`

</td>
<td>

`protected`

</td>
<td>

[`Configuration`](../../../api/management-sdk/globals.md#configuration)

</td>
<td>

`DefaultConfig`

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-1" id="methods-1"></a>

### isJsonMime() <a href="#isjsonmime-1" id="isjsonmime-1"></a>

```ts
protected isJsonMime(mime: undefined | null | string): boolean
```

Check if the given MIME is a JSON MIME.
JSON MIME examples:
  application/json
  application/json; charset=UTF8
  APPLICATION/JSON
  application/vnd.company+json

###### Parameters <a href="#parameters-39" id="parameters-39"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`mime`

</td>
<td>

`undefined` \| `null` \| `string`

</td>
<td>

MIME (Multipurpose Internet Mail Extensions)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-39" id="returns-39"></a>

`boolean`

True if the given MIME is JSON, false otherwise.

### request() <a href="#request-1" id="request-1"></a>

```ts
protected request(context: RequestOpts, initOverrides?: RequestInit | InitOverrideFunction): Promise<Response>
```

###### Parameters <a href="#parameters-40" id="parameters-40"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`context`

</td>
<td>

[`RequestOpts`](../../../api/management-sdk/globals.md#requestopts)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-40" id="returns-40"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

### withMiddleware() <a href="#withmiddleware-1" id="withmiddleware-1"></a>

```ts
withMiddleware<T>(this: T, ...middlewares: Middleware[]): T
```

###### Type Parameters <a href="#type-parameters-3" id="type-parameters-3"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-41" id="parameters-41"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`middlewares`

</td>
<td>

[`Middleware`](../../../api/management-sdk/globals.md#middleware)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-41" id="returns-41"></a>

`T`

### withPostMiddleware() <a href="#withpostmiddleware-1" id="withpostmiddleware-1"></a>

```ts
withPostMiddleware<T>(this: T, ...postMiddlewares: (
  | undefined
  | (context: ResponseContext) => Promise<
  | void
  | Response>)[]): T
```

###### Type Parameters <a href="#type-parameters-4" id="type-parameters-4"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-42" id="parameters-42"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`postMiddlewares`

</td>
<td>

( \| `undefined` \| (`context`: [`ResponseContext`](../../../api/management-sdk/globals.md#responsecontext)) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\< \| `void` \| [`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-42" id="returns-42"></a>

`T`

### withPreMiddleware() <a href="#withpremiddleware-1" id="withpremiddleware-1"></a>

```ts
withPreMiddleware<T>(this: T, ...preMiddlewares: (
  | undefined
  | (context: RequestContext) => Promise<void | FetchParams>)[]): T
```

###### Type Parameters <a href="#type-parameters-5" id="type-parameters-5"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-43" id="parameters-43"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`preMiddlewares`

</td>
<td>

( \| `undefined` \| (`context`: [`RequestContext`](../../../api/management-sdk/globals.md#requestcontext)) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void` \| [`FetchParams`](../../../api/management-sdk/globals.md#fetchparams)\>)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-43" id="returns-43"></a>

`T`

***

### BlobApiResponse <a href="#blobapiresponse" id="blobapiresponse"></a>

#### Constructors <a href="#constructors-2" id="constructors-2"></a>

### new BlobApiResponse() <a href="#new-blobapiresponse" id="new-blobapiresponse"></a>

```ts
new BlobApiResponse(raw: Response): BlobApiResponse
```

###### Parameters <a href="#parameters-44" id="parameters-44"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`raw`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-44" id="returns-44"></a>

[`BlobApiResponse`](../../../api/management-sdk/globals.md#blobapiresponse)

#### Properties <a href="#properties-2" id="properties-2"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="raw"></a> `raw`

</td>
<td>

`public`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-2" id="methods-2"></a>

### value() <a href="#value" id="value"></a>

```ts
value(): Promise<Blob>
```

###### Returns <a href="#returns-45" id="returns-45"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Blob`](https://developer.mozilla.org/docs/Web/API/Blob)\>

***

### Configuration <a href="#configuration" id="configuration"></a>

#### Constructors <a href="#constructors-3" id="constructors-3"></a>

### new Configuration() <a href="#new-configuration" id="new-configuration"></a>

```ts
new Configuration(configuration: ConfigurationParameters): Configuration
```

###### Parameters <a href="#parameters-45" id="parameters-45"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`configuration`

</td>
<td>

[`ConfigurationParameters`](../../../api/management-sdk/globals.md#configurationparameters)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-46" id="returns-46"></a>

[`Configuration`](../../../api/management-sdk/globals.md#configuration)

#### Accessors <a href="#accessors" id="accessors"></a>

### accessToken <a href="#accesstoken" id="accesstoken"></a>

###### Get Signature <a href="#get-signature" id="get-signature"></a>

```ts
get accessToken():
  | undefined
  | (name?: string, scopes?: string[]) =>
  | string
| Promise<string>
```

###### Returns <a href="#returns-47" id="returns-47"></a>

  \| `undefined`
  \| (`name`?: `string`, `scopes`?: `string`[]) => 
  \| `string`
  \| [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\>

### apiKey <a href="#apikey" id="apikey"></a>

###### Get Signature <a href="#get-signature-1" id="get-signature-1"></a>

```ts
get apiKey():
  | undefined
  | (name: string) =>
  | string
| Promise<string>
```

###### Returns <a href="#returns-48" id="returns-48"></a>

  \| `undefined`
  \| (`name`: `string`) => 
  \| `string`
  \| [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\>

### basePath <a href="#basepath" id="basepath"></a>

###### Get Signature <a href="#get-signature-2" id="get-signature-2"></a>

```ts
get basePath(): string
```

###### Returns <a href="#returns-49" id="returns-49"></a>

`string`

### config <a href="#config" id="config"></a>

###### Set Signature <a href="#set-signature" id="set-signature"></a>

```ts
set config(configuration: Configuration): void
```

###### Parameters <a href="#parameters-46" id="parameters-46"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`configuration`

</td>
<td>

[`Configuration`](../../../api/management-sdk/globals.md#configuration)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-50" id="returns-50"></a>

`void`

### credentials <a href="#credentials" id="credentials"></a>

###### Get Signature <a href="#get-signature-3" id="get-signature-3"></a>

```ts
get credentials(): undefined | RequestCredentials
```

###### Returns <a href="#returns-51" id="returns-51"></a>

`undefined` \| `RequestCredentials`

### fetchApi <a href="#fetchapi-1" id="fetchapi-1"></a>

###### Get Signature <a href="#get-signature-4" id="get-signature-4"></a>

```ts
get fetchApi():
  | undefined
| (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>
```

###### Returns <a href="#returns-52" id="returns-52"></a>

  \| `undefined`
  \| (`input`: `RequestInfo` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL), `init`?: `RequestInit`) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

### headers <a href="#headers" id="headers"></a>

###### Get Signature <a href="#get-signature-5" id="get-signature-5"></a>

```ts
get headers(): undefined | HTTPHeaders
```

###### Returns <a href="#returns-53" id="returns-53"></a>

`undefined` \| [`HTTPHeaders`](../../../api/management-sdk/globals.md#httpheaders)

### middleware <a href="#middleware-1" id="middleware-1"></a>

###### Get Signature <a href="#get-signature-6" id="get-signature-6"></a>

```ts
get middleware(): Middleware[]
```

###### Returns <a href="#returns-54" id="returns-54"></a>

[`Middleware`](../../../api/management-sdk/globals.md#middleware)[]

### password <a href="#password" id="password"></a>

###### Get Signature <a href="#get-signature-7" id="get-signature-7"></a>

```ts
get password(): undefined | string
```

###### Returns <a href="#returns-55" id="returns-55"></a>

`undefined` \| `string`

### queryParamsStringify <a href="#queryparamsstringify" id="queryparamsstringify"></a>

###### Get Signature <a href="#get-signature-8" id="get-signature-8"></a>

```ts
get queryParamsStringify(): (params: HTTPQuery) => string
```

###### Returns <a href="#returns-56" id="returns-56"></a>

`Function`

###### Parameters <a href="#parameters-47" id="parameters-47"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`params`

</td>
<td>

[`HTTPQuery`](../../../api/management-sdk/globals.md#httpquery)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-57" id="returns-57"></a>

`string`

### username <a href="#username" id="username"></a>

###### Get Signature <a href="#get-signature-9" id="get-signature-9"></a>

```ts
get username(): undefined | string
```

###### Returns <a href="#returns-58" id="returns-58"></a>

`undefined` \| `string`

***

### DefaultApi <a href="#defaultapi" id="defaultapi"></a>

DefaultApi - interface

 DefaultApiInterface

#### Extends <a href="#extends-1" id="extends-1"></a>

- [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

#### Extended by <a href="#extended-by-1" id="extended-by-1"></a>

- [`Api`](../../../api/management-sdk/globals.md#api)

#### Implements <a href="#implements" id="implements"></a>

- [`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface)

#### Constructors <a href="#constructors-4" id="constructors-4"></a>

### new DefaultApi() <a href="#new-defaultapi" id="new-defaultapi"></a>

```ts
new DefaultApi(configuration: Configuration): DefaultApi
```

###### Parameters <a href="#parameters-48" id="parameters-48"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`configuration`

</td>
<td>

[`Configuration`](../../../api/management-sdk/globals.md#configuration)

</td>
<td>

`DefaultConfig`

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-59" id="returns-59"></a>

[`DefaultApi`](../../../api/management-sdk/globals.md#defaultapi)

###### Inherited from <a href="#inherited-from-36" id="inherited-from-36"></a>

[`BaseAPI`](../../../api/management-sdk/globals.md#baseapi).[`constructor`](../../../api/management-sdk/globals.md#constructors)

#### Properties <a href="#properties-3" id="properties-3"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="configuration-3"></a> `configuration`

</td>
<td>

`protected`

</td>
<td>

[`Configuration`](../../../api/management-sdk/globals.md#configuration)

</td>
<td>

`DefaultConfig`

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-3" id="methods-3"></a>

### createFlag() <a href="#createflag-1" id="createflag-1"></a>

```ts
createFlag(requestParameters: CreateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<CreateFlag200Response>
```

Create a new flag in the application. Returns the created flag and the resulting flag-state version for every environment.
Create a flag

###### Parameters <a href="#parameters-49" id="parameters-49"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`CreateFlagOperationRequest`](../../../api/management-sdk/globals.md#createflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-60" id="returns-60"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>

###### Implementation of <a href="#implementation-of" id="implementation-of"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`createFlag`](../../../api/management-sdk/globals.md#createflag)

### createFlagRaw() <a href="#createflagraw-1" id="createflagraw-1"></a>

```ts
createFlagRaw(requestParameters: CreateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<CreateFlag200Response>>
```

Create a new flag in the application. Returns the created flag and the resulting flag-state version for every environment.
Create a flag

###### Parameters <a href="#parameters-50" id="parameters-50"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`CreateFlagOperationRequest`](../../../api/management-sdk/globals.md#createflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-61" id="returns-61"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>\>

###### Implementation of <a href="#implementation-of-1" id="implementation-of-1"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`createFlagRaw`](../../../api/management-sdk/globals.md#createflagraw)

### deleteCompany() <a href="#deletecompany-1" id="deletecompany-1"></a>

```ts
deleteCompany(requestParameters: DeleteCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<object>
```

Synchronously delete a company and its related data from an environment. Requires the `write:entities` API key scope or admin member access. By default, users that belong only to this company are also deleted; set `deleteUsers` to false to preserve them. Users that belong to other companies are always preserved.
Delete a company

###### Parameters <a href="#parameters-51" id="parameters-51"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteCompanyOperationRequest`](../../../api/management-sdk/globals.md#deletecompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-62" id="returns-62"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`object`\>

###### Implementation of <a href="#implementation-of-2" id="implementation-of-2"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`deleteCompany`](../../../api/management-sdk/globals.md#deletecompany)

### deleteCompanyRaw() <a href="#deletecompanyraw-1" id="deletecompanyraw-1"></a>

```ts
deleteCompanyRaw(requestParameters: DeleteCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<object>>
```

Synchronously delete a company and its related data from an environment. Requires the `write:entities` API key scope or admin member access. By default, users that belong only to this company are also deleted; set `deleteUsers` to false to preserve them. Users that belong to other companies are always preserved.
Delete a company

###### Parameters <a href="#parameters-52" id="parameters-52"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteCompanyOperationRequest`](../../../api/management-sdk/globals.md#deletecompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-63" id="returns-63"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<`object`\>\>

###### Implementation of <a href="#implementation-of-3" id="implementation-of-3"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`deleteCompanyRaw`](../../../api/management-sdk/globals.md#deletecompanyraw)

### deleteUser() <a href="#deleteuser-1" id="deleteuser-1"></a>

```ts
deleteUser(requestParameters: DeleteUserRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<object>
```

Synchronously delete a user and its related data, including company memberships, from an environment. Requires the `write:entities` API key scope or admin member access.
Delete a user

###### Parameters <a href="#parameters-53" id="parameters-53"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteUserRequest`](../../../api/management-sdk/globals.md#deleteuserrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-64" id="returns-64"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`object`\>

###### Implementation of <a href="#implementation-of-4" id="implementation-of-4"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`deleteUser`](../../../api/management-sdk/globals.md#deleteuser)

### deleteUserRaw() <a href="#deleteuserraw-1" id="deleteuserraw-1"></a>

```ts
deleteUserRaw(requestParameters: DeleteUserRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<object>>
```

Synchronously delete a user and its related data, including company memberships, from an environment. Requires the `write:entities` API key scope or admin member access.
Delete a user

###### Parameters <a href="#parameters-54" id="parameters-54"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteUserRequest`](../../../api/management-sdk/globals.md#deleteuserrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-65" id="returns-65"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<`object`\>\>

###### Implementation of <a href="#implementation-of-5" id="implementation-of-5"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`deleteUserRaw`](../../../api/management-sdk/globals.md#deleteuserraw)

### getApp() <a href="#getapp-1" id="getapp-1"></a>

```ts
getApp(requestParameters: GetAppRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<App>
```

Retrieve a specific application by its identifier
Get details of an application

###### Parameters <a href="#parameters-55" id="parameters-55"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetAppRequest`](../../../api/management-sdk/globals.md#getapprequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-66" id="returns-66"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`App`](../../../api/management-sdk/globals.md#app)\>

###### Implementation of <a href="#implementation-of-6" id="implementation-of-6"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getApp`](../../../api/management-sdk/globals.md#getapp)

### getAppRaw() <a href="#getappraw-1" id="getappraw-1"></a>

```ts
getAppRaw(requestParameters: GetAppRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<App>>
```

Retrieve a specific application by its identifier
Get details of an application

###### Parameters <a href="#parameters-56" id="parameters-56"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetAppRequest`](../../../api/management-sdk/globals.md#getapprequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-67" id="returns-67"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`App`](../../../api/management-sdk/globals.md#app)\>\>

###### Implementation of <a href="#implementation-of-7" id="implementation-of-7"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getAppRaw`](../../../api/management-sdk/globals.md#getappraw)

### getCompanyFlags() <a href="#getcompanyflags-1" id="getcompanyflags-1"></a>

```ts
getCompanyFlags(requestParameters: GetCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EntityFlagsResponse>
```

Retrieve flags evaluated with current runtime rules and the company\'s stored attributes. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No user or other/request context is supplied; stored attributes may differ from a live SDK request.
Get flags for a company

###### Parameters <a href="#parameters-57" id="parameters-57"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetCompanyFlagsRequest`](../../../api/management-sdk/globals.md#getcompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-68" id="returns-68"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>

###### Implementation of <a href="#implementation-of-8" id="implementation-of-8"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getCompanyFlags`](../../../api/management-sdk/globals.md#getcompanyflags)

### getCompanyFlagsRaw() <a href="#getcompanyflagsraw-1" id="getcompanyflagsraw-1"></a>

```ts
getCompanyFlagsRaw(requestParameters: GetCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EntityFlagsResponse>>
```

Retrieve flags evaluated with current runtime rules and the company\'s stored attributes. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No user or other/request context is supplied; stored attributes may differ from a live SDK request.
Get flags for a company

###### Parameters <a href="#parameters-58" id="parameters-58"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetCompanyFlagsRequest`](../../../api/management-sdk/globals.md#getcompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-69" id="returns-69"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>\>

###### Implementation of <a href="#implementation-of-9" id="implementation-of-9"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getCompanyFlagsRaw`](../../../api/management-sdk/globals.md#getcompanyflagsraw)

### getEnvironment() <a href="#getenvironment-1" id="getenvironment-1"></a>

```ts
getEnvironment(requestParameters: GetEnvironmentRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<Environment>
```

Retrieve details for a specific environment
Get environment details

###### Parameters <a href="#parameters-59" id="parameters-59"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetEnvironmentRequest`](../../../api/management-sdk/globals.md#getenvironmentrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-70" id="returns-70"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Environment`](../../../api/management-sdk/globals.md#environment)\>

###### Implementation of <a href="#implementation-of-10" id="implementation-of-10"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getEnvironment`](../../../api/management-sdk/globals.md#getenvironment)

### getEnvironmentRaw() <a href="#getenvironmentraw-1" id="getenvironmentraw-1"></a>

```ts
getEnvironmentRaw(requestParameters: GetEnvironmentRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<Environment>>
```

Retrieve details for a specific environment
Get environment details

###### Parameters <a href="#parameters-60" id="parameters-60"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetEnvironmentRequest`](../../../api/management-sdk/globals.md#getenvironmentrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-71" id="returns-71"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`Environment`](../../../api/management-sdk/globals.md#environment)\>\>

###### Implementation of <a href="#implementation-of-11" id="implementation-of-11"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getEnvironmentRaw`](../../../api/management-sdk/globals.md#getenvironmentraw)

### getFlagTargeting() <a href="#getflagtargeting-1" id="getflagtargeting-1"></a>

```ts
getFlagTargeting(requestParameters: GetFlagTargetingRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<FlagTargeting>
```

Read a Boolean flag\'s authored targeting mode, saved explicit assignments, and compiled runtime enable rules. Requires `read`. Saved targets may remain configured while No one disables all effective rules. Version, mode, assignments, and effective rules come from one configuration snapshot. This does not guarantee SDK propagation or replay a live evaluation context.
Get flag targeting for an environment

###### Parameters <a href="#parameters-61" id="parameters-61"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetFlagTargetingRequest`](../../../api/management-sdk/globals.md#getflagtargetingrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-72" id="returns-72"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)\>

###### Implementation of <a href="#implementation-of-12" id="implementation-of-12"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getFlagTargeting`](../../../api/management-sdk/globals.md#getflagtargeting)

### getFlagTargetingRaw() <a href="#getflagtargetingraw-1" id="getflagtargetingraw-1"></a>

```ts
getFlagTargetingRaw(requestParameters: GetFlagTargetingRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<FlagTargeting>>
```

Read a Boolean flag\'s authored targeting mode, saved explicit assignments, and compiled runtime enable rules. Requires `read`. Saved targets may remain configured while No one disables all effective rules. Version, mode, assignments, and effective rules come from one configuration snapshot. This does not guarantee SDK propagation or replay a live evaluation context.
Get flag targeting for an environment

###### Parameters <a href="#parameters-62" id="parameters-62"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetFlagTargetingRequest`](../../../api/management-sdk/globals.md#getflagtargetingrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-73" id="returns-73"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)\>\>

###### Implementation of <a href="#implementation-of-13" id="implementation-of-13"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getFlagTargetingRaw`](../../../api/management-sdk/globals.md#getflagtargetingraw)

### getUserFlags() <a href="#getuserflags-1" id="getuserflags-1"></a>

```ts
getUserFlags(requestParameters: GetUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EntityFlagsResponse>
```

Retrieve flags evaluated with current runtime rules and stored user attributes, also checking each stored company membership separately. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No other/request context is supplied; this is not a replay of a single live SDK request.
Get flags for a user

###### Parameters <a href="#parameters-63" id="parameters-63"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetUserFlagsRequest`](../../../api/management-sdk/globals.md#getuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-74" id="returns-74"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>

###### Implementation of <a href="#implementation-of-14" id="implementation-of-14"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getUserFlags`](../../../api/management-sdk/globals.md#getuserflags)

### getUserFlagsRaw() <a href="#getuserflagsraw-1" id="getuserflagsraw-1"></a>

```ts
getUserFlagsRaw(requestParameters: GetUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EntityFlagsResponse>>
```

Retrieve flags evaluated with current runtime rules and stored user attributes, also checking each stored company membership separately. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No other/request context is supplied; this is not a replay of a single live SDK request.
Get flags for a user

###### Parameters <a href="#parameters-64" id="parameters-64"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetUserFlagsRequest`](../../../api/management-sdk/globals.md#getuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-75" id="returns-75"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>\>

###### Implementation of <a href="#implementation-of-15" id="implementation-of-15"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`getUserFlagsRaw`](../../../api/management-sdk/globals.md#getuserflagsraw)

### isJsonMime() <a href="#isjsonmime-2" id="isjsonmime-2"></a>

```ts
protected isJsonMime(mime: undefined | null | string): boolean
```

Check if the given MIME is a JSON MIME.
JSON MIME examples:
  application/json
  application/json; charset=UTF8
  APPLICATION/JSON
  application/vnd.company+json

###### Parameters <a href="#parameters-65" id="parameters-65"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`mime`

</td>
<td>

`undefined` \| `null` \| `string`

</td>
<td>

MIME (Multipurpose Internet Mail Extensions)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-76" id="returns-76"></a>

`boolean`

True if the given MIME is JSON, false otherwise.

###### Inherited from <a href="#inherited-from-37" id="inherited-from-37"></a>

[`BaseAPI`](../../../api/management-sdk/globals.md#baseapi).[`isJsonMime`](../../../api/management-sdk/globals.md#isjsonmime)

### listApps() <a href="#listapps-1" id="listapps-1"></a>

```ts
listApps(requestParameters: ListAppsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<AppHeaderCollection>
```

Retrieve all accessible applications
List of applications

###### Parameters <a href="#parameters-66" id="parameters-66"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListAppsRequest`](../../../api/management-sdk/globals.md#listappsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-77" id="returns-77"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)\>

###### Implementation of <a href="#implementation-of-16" id="implementation-of-16"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`listApps`](../../../api/management-sdk/globals.md#listapps)

### listAppsRaw() <a href="#listappsraw-1" id="listappsraw-1"></a>

```ts
listAppsRaw(requestParameters: ListAppsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<AppHeaderCollection>>
```

Retrieve all accessible applications
List of applications

###### Parameters <a href="#parameters-67" id="parameters-67"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListAppsRequest`](../../../api/management-sdk/globals.md#listappsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-78" id="returns-78"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)\>\>

###### Implementation of <a href="#implementation-of-17" id="implementation-of-17"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`listAppsRaw`](../../../api/management-sdk/globals.md#listappsraw)

### listEnvironments() <a href="#listenvironments-1" id="listenvironments-1"></a>

```ts
listEnvironments(requestParameters: ListEnvironmentsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EnvironmentHeaderCollection>
```

Retrieve all environments for a specific application
List environments for application

###### Parameters <a href="#parameters-68" id="parameters-68"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListEnvironmentsRequest`](../../../api/management-sdk/globals.md#listenvironmentsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-79" id="returns-79"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)\>

###### Implementation of <a href="#implementation-of-18" id="implementation-of-18"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`listEnvironments`](../../../api/management-sdk/globals.md#listenvironments)

### listEnvironmentsRaw() <a href="#listenvironmentsraw-1" id="listenvironmentsraw-1"></a>

```ts
listEnvironmentsRaw(requestParameters: ListEnvironmentsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EnvironmentHeaderCollection>>
```

Retrieve all environments for a specific application
List environments for application

###### Parameters <a href="#parameters-69" id="parameters-69"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListEnvironmentsRequest`](../../../api/management-sdk/globals.md#listenvironmentsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-80" id="returns-80"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)\>\>

###### Implementation of <a href="#implementation-of-19" id="implementation-of-19"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`listEnvironmentsRaw`](../../../api/management-sdk/globals.md#listenvironmentsraw)

### listFlags() <a href="#listflags-1" id="listflags-1"></a>

```ts
listFlags(requestParameters: ListFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<FlagHeaderCollection>
```

Retrieve all flags for a specific application
List flags for application

###### Parameters <a href="#parameters-70" id="parameters-70"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListFlagsRequest`](../../../api/management-sdk/globals.md#listflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-81" id="returns-81"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)\>

###### Implementation of <a href="#implementation-of-20" id="implementation-of-20"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`listFlags`](../../../api/management-sdk/globals.md#listflags)

### listFlagsRaw() <a href="#listflagsraw-1" id="listflagsraw-1"></a>

```ts
listFlagsRaw(requestParameters: ListFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<FlagHeaderCollection>>
```

Retrieve all flags for a specific application
List flags for application

###### Parameters <a href="#parameters-71" id="parameters-71"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListFlagsRequest`](../../../api/management-sdk/globals.md#listflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-82" id="returns-82"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)\>\>

###### Implementation of <a href="#implementation-of-21" id="implementation-of-21"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`listFlagsRaw`](../../../api/management-sdk/globals.md#listflagsraw)

### request() <a href="#request-2" id="request-2"></a>

```ts
protected request(context: RequestOpts, initOverrides?: RequestInit | InitOverrideFunction): Promise<Response>
```

###### Parameters <a href="#parameters-72" id="parameters-72"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`context`

</td>
<td>

[`RequestOpts`](../../../api/management-sdk/globals.md#requestopts)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-83" id="returns-83"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

###### Inherited from <a href="#inherited-from-38" id="inherited-from-38"></a>

[`BaseAPI`](../../../api/management-sdk/globals.md#baseapi).[`request`](../../../api/management-sdk/globals.md#request)

### updateCompanyFlags() <a href="#updatecompanyflags-1" id="updatecompanyflags-1"></a>

```ts
updateCompanyFlags(requestParameters: UpdateCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpdateEntityFlagsResponse>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a company in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a company

###### Parameters <a href="#parameters-73" id="parameters-73"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateCompanyFlagsRequest`](../../../api/management-sdk/globals.md#updatecompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-84" id="returns-84"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>

###### Implementation of <a href="#implementation-of-22" id="implementation-of-22"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`updateCompanyFlags`](../../../api/management-sdk/globals.md#updatecompanyflags)

### updateCompanyFlagsRaw() <a href="#updatecompanyflagsraw-1" id="updatecompanyflagsraw-1"></a>

```ts
updateCompanyFlagsRaw(requestParameters: UpdateCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpdateEntityFlagsResponse>>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a company in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a company

###### Parameters <a href="#parameters-74" id="parameters-74"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateCompanyFlagsRequest`](../../../api/management-sdk/globals.md#updatecompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-85" id="returns-85"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>\>

###### Implementation of <a href="#implementation-of-23" id="implementation-of-23"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`updateCompanyFlagsRaw`](../../../api/management-sdk/globals.md#updatecompanyflagsraw)

### updateFlag() <a href="#updateflag-1" id="updateflag-1"></a>

```ts
updateFlag(requestParameters: UpdateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<CreateFlag200Response>
```

Supply exactly one of `flagId` or `flagKey` and at least one field to update. Keys are case-sensitive and scoped to the app. Omitted fields are unchanged. All changes are atomic.  `write:flag` allows `name`, `description`, `ownerUserId`, `ownerEmail` and `permanent`. `write:flag:targeting` allows `isArchived`, `secret`, `optInEnabled`, `stageId` and `targeting`. Every supplied field requires its scope, even for unchanged values. Mixed updates require both scopes.  Set `optInEnabled` to true or false on a public Boolean flag to toggle end-user opt-in across all environments, including production. This does not change targeting modes. Opt-ins stay inactive where targeting is `none`. Disabling preserves memberships; re-enabling restores their effect. A flag cannot be both secret and opt-in enabled.  For an active Boolean flag, set `targeting.mode` to `everyone` or `none` in `targeting.envId`. Saved targets, rules and opt-ins are preserved. Stage and visibility changes affect all environments, including production. Changing stage does not apply its targeting template. Archive or unarchive separately from targeting changes.  Omit `targeting.expectedVersion` to apply the mode to the latest configuration, or pass the version from `getFlagTargeting` to reject concurrent edits. The response includes the current flag-state version for each environment, not the targeting version.
Update a flag

###### Parameters <a href="#parameters-75" id="parameters-75"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateFlagOperationRequest`](../../../api/management-sdk/globals.md#updateflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-86" id="returns-86"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>

###### Implementation of <a href="#implementation-of-24" id="implementation-of-24"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`updateFlag`](../../../api/management-sdk/globals.md#updateflag)

### updateFlagRaw() <a href="#updateflagraw-1" id="updateflagraw-1"></a>

```ts
updateFlagRaw(requestParameters: UpdateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<CreateFlag200Response>>
```

Supply exactly one of `flagId` or `flagKey` and at least one field to update. Keys are case-sensitive and scoped to the app. Omitted fields are unchanged. All changes are atomic.  `write:flag` allows `name`, `description`, `ownerUserId`, `ownerEmail` and `permanent`. `write:flag:targeting` allows `isArchived`, `secret`, `optInEnabled`, `stageId` and `targeting`. Every supplied field requires its scope, even for unchanged values. Mixed updates require both scopes.  Set `optInEnabled` to true or false on a public Boolean flag to toggle end-user opt-in across all environments, including production. This does not change targeting modes. Opt-ins stay inactive where targeting is `none`. Disabling preserves memberships; re-enabling restores their effect. A flag cannot be both secret and opt-in enabled.  For an active Boolean flag, set `targeting.mode` to `everyone` or `none` in `targeting.envId`. Saved targets, rules and opt-ins are preserved. Stage and visibility changes affect all environments, including production. Changing stage does not apply its targeting template. Archive or unarchive separately from targeting changes.  Omit `targeting.expectedVersion` to apply the mode to the latest configuration, or pass the version from `getFlagTargeting` to reject concurrent edits. The response includes the current flag-state version for each environment, not the targeting version.
Update a flag

###### Parameters <a href="#parameters-76" id="parameters-76"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateFlagOperationRequest`](../../../api/management-sdk/globals.md#updateflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-87" id="returns-87"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>\>

###### Implementation of <a href="#implementation-of-25" id="implementation-of-25"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`updateFlagRaw`](../../../api/management-sdk/globals.md#updateflagraw)

### updateUserFlags() <a href="#updateuserflags-1" id="updateuserflags-1"></a>

```ts
updateUserFlags(requestParameters: UpdateUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpdateEntityFlagsResponse>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a user in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a user

###### Parameters <a href="#parameters-77" id="parameters-77"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateUserFlagsRequest`](../../../api/management-sdk/globals.md#updateuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-88" id="returns-88"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>

###### Implementation of <a href="#implementation-of-26" id="implementation-of-26"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`updateUserFlags`](../../../api/management-sdk/globals.md#updateuserflags)

### updateUserFlagsRaw() <a href="#updateuserflagsraw-1" id="updateuserflagsraw-1"></a>

```ts
updateUserFlagsRaw(requestParameters: UpdateUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpdateEntityFlagsResponse>>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a user in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a user

###### Parameters <a href="#parameters-78" id="parameters-78"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateUserFlagsRequest`](../../../api/management-sdk/globals.md#updateuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-89" id="returns-89"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>\>

###### Implementation of <a href="#implementation-of-27" id="implementation-of-27"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`updateUserFlagsRaw`](../../../api/management-sdk/globals.md#updateuserflagsraw)

### upsertCompany() <a href="#upsertcompany-1" id="upsertcompany-1"></a>

```ts
upsertCompany(requestParameters: UpsertCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpsertCompany200Response>
```

Synchronously create or update a company in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name and avatar attributes also update the corresponding company fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New companies may omit all fields. When this request succeeds, a subsequent company targeting request can read the company. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a company

###### Parameters <a href="#parameters-79" id="parameters-79"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertCompanyOperationRequest`](../../../api/management-sdk/globals.md#upsertcompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-90" id="returns-90"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)\>

###### Implementation of <a href="#implementation-of-28" id="implementation-of-28"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`upsertCompany`](../../../api/management-sdk/globals.md#upsertcompany)

### upsertCompanyRaw() <a href="#upsertcompanyraw-1" id="upsertcompanyraw-1"></a>

```ts
upsertCompanyRaw(requestParameters: UpsertCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpsertCompany200Response>>
```

Synchronously create or update a company in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name and avatar attributes also update the corresponding company fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New companies may omit all fields. When this request succeeds, a subsequent company targeting request can read the company. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a company

###### Parameters <a href="#parameters-80" id="parameters-80"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertCompanyOperationRequest`](../../../api/management-sdk/globals.md#upsertcompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-91" id="returns-91"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)\>\>

###### Implementation of <a href="#implementation-of-29" id="implementation-of-29"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`upsertCompanyRaw`](../../../api/management-sdk/globals.md#upsertcompanyraw)

### upsertUser() <a href="#upsertuser-1" id="upsertuser-1"></a>

```ts
upsertUser(requestParameters: UpsertUserOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpsertUser200Response>
```

Synchronously create or update a user in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name, email, and avatar attributes also update the corresponding user fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New users may omit all fields. When this request succeeds, a subsequent user targeting request can read the user. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a user

###### Parameters <a href="#parameters-81" id="parameters-81"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertUserOperationRequest`](../../../api/management-sdk/globals.md#upsertuseroperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-92" id="returns-92"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)\>

###### Implementation of <a href="#implementation-of-30" id="implementation-of-30"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`upsertUser`](../../../api/management-sdk/globals.md#upsertuser)

### upsertUserRaw() <a href="#upsertuserraw-1" id="upsertuserraw-1"></a>

```ts
upsertUserRaw(requestParameters: UpsertUserOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpsertUser200Response>>
```

Synchronously create or update a user in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name, email, and avatar attributes also update the corresponding user fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New users may omit all fields. When this request succeeds, a subsequent user targeting request can read the user. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a user

###### Parameters <a href="#parameters-82" id="parameters-82"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertUserOperationRequest`](../../../api/management-sdk/globals.md#upsertuseroperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-93" id="returns-93"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)\>\>

###### Implementation of <a href="#implementation-of-31" id="implementation-of-31"></a>

[`DefaultApiInterface`](../../../api/management-sdk/globals.md#defaultapiinterface).[`upsertUserRaw`](../../../api/management-sdk/globals.md#upsertuserraw)

### withMiddleware() <a href="#withmiddleware-2" id="withmiddleware-2"></a>

```ts
withMiddleware<T>(this: T, ...middlewares: Middleware[]): T
```

###### Type Parameters <a href="#type-parameters-6" id="type-parameters-6"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-83" id="parameters-83"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`middlewares`

</td>
<td>

[`Middleware`](../../../api/management-sdk/globals.md#middleware)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-94" id="returns-94"></a>

`T`

###### Inherited from <a href="#inherited-from-39" id="inherited-from-39"></a>

[`BaseAPI`](../../../api/management-sdk/globals.md#baseapi).[`withMiddleware`](../../../api/management-sdk/globals.md#withmiddleware)

### withPostMiddleware() <a href="#withpostmiddleware-2" id="withpostmiddleware-2"></a>

```ts
withPostMiddleware<T>(this: T, ...postMiddlewares: (
  | undefined
  | (context: ResponseContext) => Promise<
  | void
  | Response>)[]): T
```

###### Type Parameters <a href="#type-parameters-7" id="type-parameters-7"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-84" id="parameters-84"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`postMiddlewares`

</td>
<td>

( \| `undefined` \| (`context`: [`ResponseContext`](../../../api/management-sdk/globals.md#responsecontext)) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\< \| `void` \| [`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-95" id="returns-95"></a>

`T`

###### Inherited from <a href="#inherited-from-40" id="inherited-from-40"></a>

[`BaseAPI`](../../../api/management-sdk/globals.md#baseapi).[`withPostMiddleware`](../../../api/management-sdk/globals.md#withpostmiddleware)

### withPreMiddleware() <a href="#withpremiddleware-2" id="withpremiddleware-2"></a>

```ts
withPreMiddleware<T>(this: T, ...preMiddlewares: (
  | undefined
  | (context: RequestContext) => Promise<void | FetchParams>)[]): T
```

###### Type Parameters <a href="#type-parameters-8" id="type-parameters-8"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T` *extends* [`BaseAPI`](../../../api/management-sdk/globals.md#baseapi)

</td>
</tr>
</tbody>
</table>

###### Parameters <a href="#parameters-85" id="parameters-85"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`this`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

...`preMiddlewares`

</td>
<td>

( \| `undefined` \| (`context`: [`RequestContext`](../../../api/management-sdk/globals.md#requestcontext)) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void` \| [`FetchParams`](../../../api/management-sdk/globals.md#fetchparams)\>)[]

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-96" id="returns-96"></a>

`T`

###### Inherited from <a href="#inherited-from-41" id="inherited-from-41"></a>

[`BaseAPI`](../../../api/management-sdk/globals.md#baseapi).[`withPreMiddleware`](../../../api/management-sdk/globals.md#withpremiddleware)

***

### FetchError <a href="#fetcherror" id="fetcherror"></a>

#### Extends <a href="#extends-2" id="extends-2"></a>

- [`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error)

#### Constructors <a href="#constructors-5" id="constructors-5"></a>

### new FetchError() <a href="#new-fetcherror" id="new-fetcherror"></a>

```ts
new FetchError(cause: Error, msg?: string): FetchError
```

###### Parameters <a href="#parameters-86" id="parameters-86"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`cause`

</td>
<td>

[`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error)

</td>
</tr>
<tr>
<td>

`msg`?

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-97" id="returns-97"></a>

[`FetchError`](../../../api/management-sdk/globals.md#fetcherror)

###### Overrides <a href="#overrides-2" id="overrides-2"></a>

```ts
Error.constructor
```

#### Properties <a href="#properties-4" id="properties-4"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
<th>Default value</th>
<th>Description</th>
<th>Overrides</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="cause"></a> `cause`

</td>
<td>

`public`

</td>
<td>

[`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error)

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="message"></a> `message`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="name"></a> `name`

</td>
<td>

`public`

</td>
<td>

`"FetchError"`

</td>
<td>

`"FetchError"`

</td>
<td>

&hyphen;

</td>
<td>

```ts
Error.name
```

</td>
</tr>
<tr>
<td>

<a id="stack"></a> `stack?`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="preparestacktrace"></a> `prepareStackTrace?`

</td>
<td>

`static`

</td>
<td>

(`err`: [`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error), `stackTraces`: `CallSite`[]) => `any`

</td>
<td>

`undefined`

</td>
<td>

Optional override for formatting stack traces

**See**

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="stacktracelimit"></a> `stackTraceLimit`

</td>
<td>

`static`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-4" id="methods-4"></a>

### captureStackTrace() <a href="#capturestacktrace" id="capturestacktrace"></a>

```ts
static captureStackTrace(targetObject: object, constructorOpt?: Function): void
```

Create .stack property on a target object

###### Parameters <a href="#parameters-87" id="parameters-87"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`targetObject`

</td>
<td>

`object`

</td>
</tr>
<tr>
<td>

`constructorOpt`?

</td>
<td>

[`Function`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-98" id="returns-98"></a>

`void`

###### Inherited from <a href="#inherited-from-42" id="inherited-from-42"></a>

```ts
Error.captureStackTrace
```

***

### JSONApiResponse\<T\> <a href="#jsonapiresponset" id="jsonapiresponset"></a>

#### Type Parameters <a href="#type-parameters-9" id="type-parameters-9"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T`

</td>
</tr>
</tbody>
</table>

#### Constructors <a href="#constructors-6" id="constructors-6"></a>

### new JSONApiResponse() <a href="#new-jsonapiresponse" id="new-jsonapiresponse"></a>

```ts
new JSONApiResponse<T>(raw: Response, transformer: ResponseTransformer<T>): JSONApiResponse<T>
```

###### Parameters <a href="#parameters-88" id="parameters-88"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`raw`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
<tr>
<td>

`transformer`

</td>
<td>

[`ResponseTransformer`](../../../api/management-sdk/globals.md#responsetransformert)\<`T`\>

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-99" id="returns-99"></a>

[`JSONApiResponse`](../../../api/management-sdk/globals.md#jsonapiresponset)\<`T`\>

#### Properties <a href="#properties-5" id="properties-5"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="raw-1"></a> `raw`

</td>
<td>

`public`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-5" id="methods-5"></a>

### value() <a href="#value-1" id="value-1"></a>

```ts
value(): Promise<T>
```

###### Returns <a href="#returns-100" id="returns-100"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`T`\>

***

### ReflagApiError <a href="#reflagapierror" id="reflagapierror"></a>

#### Extends <a href="#extends-3" id="extends-3"></a>

- [`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error)

#### Constructors <a href="#constructors-7" id="constructors-7"></a>

### new ReflagApiError() <a href="#new-reflagapierror" id="new-reflagapierror"></a>

```ts
new ReflagApiError(
   status: number,
   message: string,
   code?: string,
   details?: unknown): ReflagApiError
```

###### Parameters <a href="#parameters-89" id="parameters-89"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`status`

</td>
<td>

`number`

</td>
</tr>
<tr>
<td>

`message`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`code`?

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`details`?

</td>
<td>

`unknown`

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-101" id="returns-101"></a>

[`ReflagApiError`](../../../api/management-sdk/globals.md#reflagapierror)

###### Overrides <a href="#overrides-3" id="overrides-3"></a>

```ts
Error.constructor
```

#### Properties <a href="#properties-6" id="properties-6"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="code"></a> `code?`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="details"></a> `details?`

</td>
<td>

`public`

</td>
<td>

`unknown`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="message-1"></a> `message`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="name-1"></a> `name`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="stack-1"></a> `stack?`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="status"></a> `status`

</td>
<td>

`public`

</td>
<td>

`number`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="preparestacktrace-1"></a> `prepareStackTrace?`

</td>
<td>

`static`

</td>
<td>

(`err`: [`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error), `stackTraces`: `CallSite`[]) => `any`

</td>
<td>

Optional override for formatting stack traces

**See**

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

</td>
</tr>
<tr>
<td>

<a id="stacktracelimit-1"></a> `stackTraceLimit`

</td>
<td>

`static`

</td>
<td>

`number`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-6" id="methods-6"></a>

### captureStackTrace() <a href="#capturestacktrace-1" id="capturestacktrace-1"></a>

```ts
static captureStackTrace(targetObject: object, constructorOpt?: Function): void
```

Create .stack property on a target object

###### Parameters <a href="#parameters-90" id="parameters-90"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`targetObject`

</td>
<td>

`object`

</td>
</tr>
<tr>
<td>

`constructorOpt`?

</td>
<td>

[`Function`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-102" id="returns-102"></a>

`void`

###### Inherited from <a href="#inherited-from-43" id="inherited-from-43"></a>

```ts
Error.captureStackTrace
```

***

### RequiredError <a href="#requirederror" id="requirederror"></a>

#### Extends <a href="#extends-4" id="extends-4"></a>

- [`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error)

#### Constructors <a href="#constructors-8" id="constructors-8"></a>

### new RequiredError() <a href="#new-requirederror" id="new-requirederror"></a>

```ts
new RequiredError(field: string, msg?: string): RequiredError
```

###### Parameters <a href="#parameters-91" id="parameters-91"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`field`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`msg`?

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-103" id="returns-103"></a>

[`RequiredError`](../../../api/management-sdk/globals.md#requirederror)

###### Overrides <a href="#overrides-4" id="overrides-4"></a>

```ts
Error.constructor
```

#### Properties <a href="#properties-7" id="properties-7"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
<th>Default value</th>
<th>Description</th>
<th>Overrides</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="field"></a> `field`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="message-2"></a> `message`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="name-2"></a> `name`

</td>
<td>

`public`

</td>
<td>

`"RequiredError"`

</td>
<td>

`"RequiredError"`

</td>
<td>

&hyphen;

</td>
<td>

```ts
Error.name
```

</td>
</tr>
<tr>
<td>

<a id="stack-2"></a> `stack?`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="preparestacktrace-2"></a> `prepareStackTrace?`

</td>
<td>

`static`

</td>
<td>

(`err`: [`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error), `stackTraces`: `CallSite`[]) => `any`

</td>
<td>

`undefined`

</td>
<td>

Optional override for formatting stack traces

**See**

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="stacktracelimit-2"></a> `stackTraceLimit`

</td>
<td>

`static`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-7" id="methods-7"></a>

### captureStackTrace() <a href="#capturestacktrace-2" id="capturestacktrace-2"></a>

```ts
static captureStackTrace(targetObject: object, constructorOpt?: Function): void
```

Create .stack property on a target object

###### Parameters <a href="#parameters-92" id="parameters-92"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`targetObject`

</td>
<td>

`object`

</td>
</tr>
<tr>
<td>

`constructorOpt`?

</td>
<td>

[`Function`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-104" id="returns-104"></a>

`void`

###### Inherited from <a href="#inherited-from-44" id="inherited-from-44"></a>

```ts
Error.captureStackTrace
```

***

### ResponseError <a href="#responseerror" id="responseerror"></a>

#### Extends <a href="#extends-5" id="extends-5"></a>

- [`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error)

#### Constructors <a href="#constructors-9" id="constructors-9"></a>

### new ResponseError() <a href="#new-responseerror" id="new-responseerror"></a>

```ts
new ResponseError(response: Response, msg?: string): ResponseError
```

###### Parameters <a href="#parameters-93" id="parameters-93"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`response`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
<tr>
<td>

`msg`?

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-105" id="returns-105"></a>

[`ResponseError`](../../../api/management-sdk/globals.md#responseerror)

###### Overrides <a href="#overrides-5" id="overrides-5"></a>

```ts
Error.constructor
```

#### Properties <a href="#properties-8" id="properties-8"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
<th>Default value</th>
<th>Description</th>
<th>Overrides</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="message-3"></a> `message`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="name-3"></a> `name`

</td>
<td>

`public`

</td>
<td>

`"ResponseError"`

</td>
<td>

`"ResponseError"`

</td>
<td>

&hyphen;

</td>
<td>

```ts
Error.name
```

</td>
</tr>
<tr>
<td>

<a id="response"></a> `response`

</td>
<td>

`public`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="stack-3"></a> `stack?`

</td>
<td>

`public`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="preparestacktrace-3"></a> `prepareStackTrace?`

</td>
<td>

`static`

</td>
<td>

(`err`: [`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error), `stackTraces`: `CallSite`[]) => `any`

</td>
<td>

`undefined`

</td>
<td>

Optional override for formatting stack traces

**See**

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="stacktracelimit-3"></a> `stackTraceLimit`

</td>
<td>

`static`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-8" id="methods-8"></a>

### captureStackTrace() <a href="#capturestacktrace-3" id="capturestacktrace-3"></a>

```ts
static captureStackTrace(targetObject: object, constructorOpt?: Function): void
```

Create .stack property on a target object

###### Parameters <a href="#parameters-94" id="parameters-94"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`targetObject`

</td>
<td>

`object`

</td>
</tr>
<tr>
<td>

`constructorOpt`?

</td>
<td>

[`Function`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-106" id="returns-106"></a>

`void`

###### Inherited from <a href="#inherited-from-45" id="inherited-from-45"></a>

```ts
Error.captureStackTrace
```

***

### TextApiResponse <a href="#textapiresponse" id="textapiresponse"></a>

#### Constructors <a href="#constructors-10" id="constructors-10"></a>

### new TextApiResponse() <a href="#new-textapiresponse" id="new-textapiresponse"></a>

```ts
new TextApiResponse(raw: Response): TextApiResponse
```

###### Parameters <a href="#parameters-95" id="parameters-95"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`raw`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-107" id="returns-107"></a>

[`TextApiResponse`](../../../api/management-sdk/globals.md#textapiresponse)

#### Properties <a href="#properties-9" id="properties-9"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="raw-2"></a> `raw`

</td>
<td>

`public`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-9" id="methods-9"></a>

### value() <a href="#value-2" id="value-2"></a>

```ts
value(): Promise<string>
```

###### Returns <a href="#returns-108" id="returns-108"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\>

***

### VoidApiResponse <a href="#voidapiresponse" id="voidapiresponse"></a>

#### Constructors <a href="#constructors-11" id="constructors-11"></a>

### new VoidApiResponse() <a href="#new-voidapiresponse" id="new-voidapiresponse"></a>

```ts
new VoidApiResponse(raw: Response): VoidApiResponse
```

###### Parameters <a href="#parameters-96" id="parameters-96"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`raw`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-109" id="returns-109"></a>

[`VoidApiResponse`](../../../api/management-sdk/globals.md#voidapiresponse)

#### Properties <a href="#properties-10" id="properties-10"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Modifier</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="raw-3"></a> `raw`

</td>
<td>

`public`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-10" id="methods-10"></a>

### value() <a href="#value-3" id="value-3"></a>

```ts
value(): Promise<void>
```

###### Returns <a href="#returns-110" id="returns-110"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void`\>

## Interfaces <a href="#interfaces" id="interfaces"></a>

### ApiResponse\<T\> <a href="#apiresponset" id="apiresponset"></a>

#### Type Parameters <a href="#type-parameters-10" id="type-parameters-10"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T`

</td>
</tr>
</tbody>
</table>

#### Properties <a href="#properties-11" id="properties-11"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="raw-4"></a> `raw`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
</tbody>
</table>

#### Methods <a href="#methods-11" id="methods-11"></a>

### value() <a href="#value-4" id="value-4"></a>

```ts
value(): Promise<T>
```

###### Returns <a href="#returns-111" id="returns-111"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`T`\>

***

### App <a href="#app" id="app"></a>

App information with related collections
 App

#### Properties <a href="#properties-12" id="properties-12"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="demo"></a> `demo`

</td>
<td>

`boolean`

</td>
<td>

Whether the app is a demo app

</td>
</tr>
<tr>
<td>

<a id="environments"></a> `environments`

</td>
<td>

[`Environment`](../../../api/management-sdk/globals.md#environment)[]

</td>
<td>

Environments within the app

</td>
</tr>
<tr>
<td>

<a id="flagkeyformat"></a> `flagKeyFormat`

</td>
<td>

[`FlagKeyFormat`](../../../api/management-sdk/globals.md#flagkeyformat)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="id"></a> `id`

</td>
<td>

`string`

</td>
<td>

App identifier

</td>
</tr>
<tr>
<td>

<a id="name-4"></a> `name`

</td>
<td>

`string`

</td>
<td>

App name

</td>
</tr>
<tr>
<td>

<a id="org"></a> `org`

</td>
<td>

[`OrgHeader`](../../../api/management-sdk/globals.md#orgheader)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="segments"></a> `segments`

</td>
<td>

[`SegmentHeader`](../../../api/management-sdk/globals.md#segmentheader)[]

</td>
<td>

Segments within the app

</td>
</tr>
<tr>
<td>

<a id="stages"></a> `stages`

</td>
<td>

[`StageHeader`](../../../api/management-sdk/globals.md#stageheader)[]

</td>
<td>

Stages within the app

</td>
</tr>
</tbody>
</table>

***

### AppHeader <a href="#appheader" id="appheader"></a>

Basic app information
 AppHeader

#### Properties <a href="#properties-13" id="properties-13"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="demo-1"></a> `demo`

</td>
<td>

`boolean`

</td>
<td>

Whether the app is a demo app

</td>
</tr>
<tr>
<td>

<a id="environments-1"></a> `environments`

</td>
<td>

[`EnvironmentHeader`](../../../api/management-sdk/globals.md#environmentheader)[]

</td>
<td>

Environments within the app

</td>
</tr>
<tr>
<td>

<a id="flagkeyformat-1"></a> `flagKeyFormat`

</td>
<td>

[`FlagKeyFormat`](../../../api/management-sdk/globals.md#flagkeyformat)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="id-1"></a> `id`

</td>
<td>

`string`

</td>
<td>

App identifier

</td>
</tr>
<tr>
<td>

<a id="name-5"></a> `name`

</td>
<td>

`string`

</td>
<td>

App name

</td>
</tr>
<tr>
<td>

<a id="org-1"></a> `org`

</td>
<td>

[`OrgHeader`](../../../api/management-sdk/globals.md#orgheader)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### AppHeaderCollection <a href="#appheadercollection" id="appheadercollection"></a>

Collection of Basic app information
 AppHeaderCollection

#### Properties <a href="#properties-14" id="properties-14"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="data"></a> `data`

</td>
<td>

[`AppHeader`](../../../api/management-sdk/globals.md#appheader)[]

</td>
<td>

The individual items in the collection

</td>
</tr>
</tbody>
</table>

***

### ConfigurationParameters <a href="#configurationparameters" id="configurationparameters"></a>

#### Properties <a href="#properties-15" id="properties-15"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="accesstoken-1"></a> `accessToken?`

</td>
<td>

 \| `string` \| [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\> \| (`name`?: `string`, `scopes`?: `string`[]) => \| `string` \| [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\>

</td>
</tr>
<tr>
<td>

<a id="apikey-1"></a> `apiKey?`

</td>
<td>

 \| `string` \| [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\> \| (`name`: `string`) => \| `string` \| [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\>

</td>
</tr>
<tr>
<td>

<a id="basepath-1"></a> `basePath?`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="credentials-1"></a> `credentials?`

</td>
<td>

`RequestCredentials`

</td>
</tr>
<tr>
<td>

<a id="fetchapi-1"></a> `fetchApi?`

</td>
<td>

(`input`: `RequestInfo` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL), `init`?: `RequestInit`) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

</td>
</tr>
<tr>
<td>

<a id="headers-1"></a> `headers?`

</td>
<td>

[`HTTPHeaders`](../../../api/management-sdk/globals.md#httpheaders)

</td>
</tr>
<tr>
<td>

<a id="middleware-1"></a> `middleware?`

</td>
<td>

[`Middleware`](../../../api/management-sdk/globals.md#middleware)[]

</td>
</tr>
<tr>
<td>

<a id="password-1"></a> `password?`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="queryparamsstringify-1"></a> `queryParamsStringify?`

</td>
<td>

(`params`: [`HTTPQuery`](../../../api/management-sdk/globals.md#httpquery)) => `string`

</td>
</tr>
<tr>
<td>

<a id="username-1"></a> `username?`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### Consume <a href="#consume" id="consume"></a>

#### Properties <a href="#properties-16" id="properties-16"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="contenttype"></a> `contentType`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### CreateFlag200Response <a href="#createflag200response" id="createflag200response"></a>

CreateFlag200Response

#### Properties <a href="#properties-17" id="properties-17"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="flag"></a> `flag`

</td>
<td>

[`CreateFlag200ResponseFlag`](../../../api/management-sdk/globals.md#createflag200responseflag)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="flagstateversions"></a> `flagStateVersions`

</td>
<td>

\{\}

</td>
<td>

Current flag-state version keyed by environment ID

</td>
</tr>
</tbody>
</table>

***

### CreateFlag200ResponseFlag <a href="#createflag200responseflag" id="createflag200responseflag"></a>

CreateFlag200ResponseFlag

#### Properties <a href="#properties-18" id="properties-18"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="archived"></a> `archived`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is archived

</td>
</tr>
<tr>
<td>

<a id="automatedsurveysenabled"></a> `automatedSurveysEnabled?`

</td>
<td>

`boolean`

</td>
<td>

Whether automated surveys are enabled for this flag

</td>
</tr>
<tr>
<td>

<a id="coderefscleanedup"></a> `codeRefsCleanedUp`

</td>
<td>

`boolean`

</td>
<td>

Whether code references for this flag have been cleaned up

</td>
</tr>
<tr>
<td>

<a id="coderefsmarkedcleanat"></a> `codeRefsMarkedCleanAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when code references were marked as cleaned up

</td>
</tr>
<tr>
<td>

<a id="coderefsmarkedcleanusername"></a> `codeRefsMarkedCleanUserName?`

</td>
<td>

`string`

</td>
<td>

Name of the user who marked code references as cleaned up

</td>
</tr>
<tr>
<td>

<a id="createdat"></a> `createdAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was created

</td>
</tr>
<tr>
<td>

<a id="description"></a> `description?`

</td>
<td>

`string`

</td>
<td>

Flag description

</td>
</tr>
<tr>
<td>

<a id="flagtype"></a> `flagType`

</td>
<td>

[`FlagType`](../../../api/management-sdk/globals.md#flagtype)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="id-2"></a> `id`

</td>
<td>

`string`

</td>
<td>

Flag ID

</td>
</tr>
<tr>
<td>

<a id="key"></a> `key`

</td>
<td>

`string`

</td>
<td>

Unique flag key

</td>
</tr>
<tr>
<td>

<a id="lastcheckat"></a> `lastCheckAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was last checked

</td>
</tr>
<tr>
<td>

<a id="lasttrackat"></a> `lastTrackAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was last tracked

</td>
</tr>
<tr>
<td>

<a id="name-6"></a> `name`

</td>
<td>

`string`

</td>
<td>

Flag name

</td>
</tr>
<tr>
<td>

<a id="norecentchecks"></a> `noRecentChecks`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag has no recent access checks

</td>
</tr>
<tr>
<td>

<a id="optinenabled"></a> `optInEnabled`

</td>
<td>

`boolean`

</td>
<td>

Flag-wide end-user opt-in setting. Opt-ins are inactive in environments targeting no one.

</td>
</tr>
<tr>
<td>

<a id="owner"></a> `owner?`

</td>
<td>

[`ReflagUserHeader`](../../../api/management-sdk/globals.md#reflaguserheader)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="parentflagid"></a> `parentFlagId?`

</td>
<td>

`string`

</td>
<td>

Parent flag ID

</td>
</tr>
<tr>
<td>

<a id="permanent"></a> `permanent`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is permanent

</td>
</tr>
<tr>
<td>

<a id="rolledouttoeveryoneat"></a> `rolledOutToEveryoneAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was rolled out to everyone

</td>
</tr>
<tr>
<td>

<a id="secret"></a> `secret`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is restricted to server SDKs

</td>
</tr>
<tr>
<td>

<a id="stage"></a> `stage?`

</td>
<td>

[`StageHeader`](../../../api/management-sdk/globals.md#stageheader)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="stale"></a> `stale`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is stale

</td>
</tr>
</tbody>
</table>

***

### CreateFlagOperationRequest <a href="#createflagoperationrequest" id="createflagoperationrequest"></a>

CreateFlagRequest

#### Extends <a href="#extends-6" id="extends-6"></a>

- [`CreateFlagRequest`](../../../api/management-sdk/globals.md#createflagrequest)

#### Properties <a href="#properties-19" id="properties-19"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid"></a> `appId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="description-1"></a> `description?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="flagtype-1"></a> `flagType?`

</td>
<td>

[`FlagType`](../../../api/management-sdk/globals.md#flagtype)

</td>
<td>

Type of the flag

</td>
</tr>
<tr>
<td>

<a id="key-1"></a> `key`

</td>
<td>

`string`

</td>
<td>

Key of the flag

</td>
</tr>
<tr>
<td>

<a id="name-7"></a> `name`

</td>
<td>

`string`

</td>
<td>

Name of the flag

</td>
</tr>
<tr>
<td>

<a id="owneremail"></a> `ownerEmail?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="owneruserid"></a> `ownerUserId?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="permanent-1"></a> `permanent?`

</td>
<td>

`boolean`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="secret-1"></a> `secret?`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is secret

</td>
</tr>
<tr>
<td>

<a id="stageid"></a> `stageId?`

</td>
<td>

`string`

</td>
<td>

Stage ID of the flag

</td>
</tr>
</tbody>
</table>

***

### CreateFlagRequest <a href="#createflagrequest" id="createflagrequest"></a>

CreateFlagRequest

#### Extended by <a href="#extended-by-2" id="extended-by-2"></a>

- [`CreateFlagOperationRequest`](../../../api/management-sdk/globals.md#createflagoperationrequest)

#### Properties <a href="#properties-20" id="properties-20"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="description-2"></a> `description?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="flagtype-2"></a> `flagType?`

</td>
<td>

[`FlagType`](../../../api/management-sdk/globals.md#flagtype)

</td>
<td>

Type of the flag

</td>
</tr>
<tr>
<td>

<a id="key-2"></a> `key`

</td>
<td>

`string`

</td>
<td>

Key of the flag

</td>
</tr>
<tr>
<td>

<a id="name-8"></a> `name`

</td>
<td>

`string`

</td>
<td>

Name of the flag

</td>
</tr>
<tr>
<td>

<a id="owneremail-1"></a> `ownerEmail?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="owneruserid-1"></a> `ownerUserId?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="permanent-2"></a> `permanent?`

</td>
<td>

`boolean`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="secret-2"></a> `secret?`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is secret

</td>
</tr>
<tr>
<td>

<a id="stageid-1"></a> `stageId?`

</td>
<td>

`string`

</td>
<td>

Stage ID of the flag

</td>
</tr>
</tbody>
</table>

***

### DefaultApiInterface <a href="#defaultapiinterface" id="defaultapiinterface"></a>

DefaultApi - interface

 DefaultApiInterface

#### Methods <a href="#methods-12" id="methods-12"></a>

### createFlag() <a href="#createflag-2" id="createflag-2"></a>

```ts
createFlag(requestParameters: CreateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<CreateFlag200Response>
```

Create a new flag in the application. Returns the created flag and the resulting flag-state version for every environment.
Create a flag

###### Parameters <a href="#parameters-97" id="parameters-97"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`CreateFlagOperationRequest`](../../../api/management-sdk/globals.md#createflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-112" id="returns-112"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>

### createFlagRaw() <a href="#createflagraw-2" id="createflagraw-2"></a>

```ts
createFlagRaw(requestParameters: CreateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<CreateFlag200Response>>
```

Create a new flag in the application. Returns the created flag and the resulting flag-state version for every environment.

###### Parameters <a href="#parameters-98" id="parameters-98"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`CreateFlagOperationRequest`](../../../api/management-sdk/globals.md#createflagoperationrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-113" id="returns-113"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>\>

###### Throws <a href="#throws" id="throws"></a>

### deleteCompany() <a href="#deletecompany-2" id="deletecompany-2"></a>

```ts
deleteCompany(requestParameters: DeleteCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<object>
```

Synchronously delete a company and its related data from an environment. Requires the `write:entities` API key scope or admin member access. By default, users that belong only to this company are also deleted; set `deleteUsers` to false to preserve them. Users that belong to other companies are always preserved.
Delete a company

###### Parameters <a href="#parameters-99" id="parameters-99"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteCompanyOperationRequest`](../../../api/management-sdk/globals.md#deletecompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-114" id="returns-114"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`object`\>

### deleteCompanyRaw() <a href="#deletecompanyraw-2" id="deletecompanyraw-2"></a>

```ts
deleteCompanyRaw(requestParameters: DeleteCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<object>>
```

Synchronously delete a company and its related data from an environment. Requires the `write:entities` API key scope or admin member access. By default, users that belong only to this company are also deleted; set `deleteUsers` to false to preserve them. Users that belong to other companies are always preserved.

###### Parameters <a href="#parameters-100" id="parameters-100"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteCompanyOperationRequest`](../../../api/management-sdk/globals.md#deletecompanyoperationrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-115" id="returns-115"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<`object`\>\>

###### Throws <a href="#throws-1" id="throws-1"></a>

### deleteUser() <a href="#deleteuser-2" id="deleteuser-2"></a>

```ts
deleteUser(requestParameters: DeleteUserRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<object>
```

Synchronously delete a user and its related data, including company memberships, from an environment. Requires the `write:entities` API key scope or admin member access.
Delete a user

###### Parameters <a href="#parameters-101" id="parameters-101"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteUserRequest`](../../../api/management-sdk/globals.md#deleteuserrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-116" id="returns-116"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`object`\>

### deleteUserRaw() <a href="#deleteuserraw-2" id="deleteuserraw-2"></a>

```ts
deleteUserRaw(requestParameters: DeleteUserRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<object>>
```

Synchronously delete a user and its related data, including company memberships, from an environment. Requires the `write:entities` API key scope or admin member access.

###### Parameters <a href="#parameters-102" id="parameters-102"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`DeleteUserRequest`](../../../api/management-sdk/globals.md#deleteuserrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-117" id="returns-117"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<`object`\>\>

###### Throws <a href="#throws-2" id="throws-2"></a>

### getApp() <a href="#getapp-2" id="getapp-2"></a>

```ts
getApp(requestParameters: GetAppRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<App>
```

Retrieve a specific application by its identifier
Get details of an application

###### Parameters <a href="#parameters-103" id="parameters-103"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetAppRequest`](../../../api/management-sdk/globals.md#getapprequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-118" id="returns-118"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`App`](../../../api/management-sdk/globals.md#app)\>

### getAppRaw() <a href="#getappraw-2" id="getappraw-2"></a>

```ts
getAppRaw(requestParameters: GetAppRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<App>>
```

Retrieve a specific application by its identifier

###### Parameters <a href="#parameters-104" id="parameters-104"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetAppRequest`](../../../api/management-sdk/globals.md#getapprequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-119" id="returns-119"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`App`](../../../api/management-sdk/globals.md#app)\>\>

###### Throws <a href="#throws-3" id="throws-3"></a>

### getCompanyFlags() <a href="#getcompanyflags-2" id="getcompanyflags-2"></a>

```ts
getCompanyFlags(requestParameters: GetCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EntityFlagsResponse>
```

Retrieve flags evaluated with current runtime rules and the company\'s stored attributes. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No user or other/request context is supplied; stored attributes may differ from a live SDK request.
Get flags for a company

###### Parameters <a href="#parameters-105" id="parameters-105"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetCompanyFlagsRequest`](../../../api/management-sdk/globals.md#getcompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-120" id="returns-120"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>

### getCompanyFlagsRaw() <a href="#getcompanyflagsraw-2" id="getcompanyflagsraw-2"></a>

```ts
getCompanyFlagsRaw(requestParameters: GetCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EntityFlagsResponse>>
```

Retrieve flags evaluated with current runtime rules and the company\'s stored attributes. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No user or other/request context is supplied; stored attributes may differ from a live SDK request.

###### Parameters <a href="#parameters-106" id="parameters-106"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetCompanyFlagsRequest`](../../../api/management-sdk/globals.md#getcompanyflagsrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-121" id="returns-121"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>\>

###### Throws <a href="#throws-4" id="throws-4"></a>

### getEnvironment() <a href="#getenvironment-2" id="getenvironment-2"></a>

```ts
getEnvironment(requestParameters: GetEnvironmentRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<Environment>
```

Retrieve details for a specific environment
Get environment details

###### Parameters <a href="#parameters-107" id="parameters-107"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetEnvironmentRequest`](../../../api/management-sdk/globals.md#getenvironmentrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-122" id="returns-122"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Environment`](../../../api/management-sdk/globals.md#environment)\>

### getEnvironmentRaw() <a href="#getenvironmentraw-2" id="getenvironmentraw-2"></a>

```ts
getEnvironmentRaw(requestParameters: GetEnvironmentRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<Environment>>
```

Retrieve details for a specific environment

###### Parameters <a href="#parameters-108" id="parameters-108"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetEnvironmentRequest`](../../../api/management-sdk/globals.md#getenvironmentrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-123" id="returns-123"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`Environment`](../../../api/management-sdk/globals.md#environment)\>\>

###### Throws <a href="#throws-5" id="throws-5"></a>

### getFlagTargeting() <a href="#getflagtargeting-2" id="getflagtargeting-2"></a>

```ts
getFlagTargeting(requestParameters: GetFlagTargetingRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<FlagTargeting>
```

Read a Boolean flag\'s authored targeting mode, saved explicit assignments, and compiled runtime enable rules. Requires `read`. Saved targets may remain configured while No one disables all effective rules. Version, mode, assignments, and effective rules come from one configuration snapshot. This does not guarantee SDK propagation or replay a live evaluation context.
Get flag targeting for an environment

###### Parameters <a href="#parameters-109" id="parameters-109"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetFlagTargetingRequest`](../../../api/management-sdk/globals.md#getflagtargetingrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-124" id="returns-124"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)\>

### getFlagTargetingRaw() <a href="#getflagtargetingraw-2" id="getflagtargetingraw-2"></a>

```ts
getFlagTargetingRaw(requestParameters: GetFlagTargetingRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<FlagTargeting>>
```

Read a Boolean flag\'s authored targeting mode, saved explicit assignments, and compiled runtime enable rules. Requires `read`. Saved targets may remain configured while No one disables all effective rules. Version, mode, assignments, and effective rules come from one configuration snapshot. This does not guarantee SDK propagation or replay a live evaluation context.

###### Parameters <a href="#parameters-110" id="parameters-110"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetFlagTargetingRequest`](../../../api/management-sdk/globals.md#getflagtargetingrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-125" id="returns-125"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)\>\>

###### Throws <a href="#throws-6" id="throws-6"></a>

### getUserFlags() <a href="#getuserflags-2" id="getuserflags-2"></a>

```ts
getUserFlags(requestParameters: GetUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EntityFlagsResponse>
```

Retrieve flags evaluated with current runtime rules and stored user attributes, also checking each stored company membership separately. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No other/request context is supplied; this is not a replay of a single live SDK request.
Get flags for a user

###### Parameters <a href="#parameters-111" id="parameters-111"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetUserFlagsRequest`](../../../api/management-sdk/globals.md#getuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-126" id="returns-126"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>

### getUserFlagsRaw() <a href="#getuserflagsraw-2" id="getuserflagsraw-2"></a>

```ts
getUserFlagsRaw(requestParameters: GetUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EntityFlagsResponse>>
```

Retrieve flags evaluated with current runtime rules and stored user attributes, also checking each stored company membership separately. value is the evaluated enabled state, not a default or the last SDK result. specificTargetValue is saved assignment metadata and can remain true while No one makes value false. No other/request context is supplied; this is not a replay of a single live SDK request.

###### Parameters <a href="#parameters-112" id="parameters-112"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`GetUserFlagsRequest`](../../../api/management-sdk/globals.md#getuserflagsrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-127" id="returns-127"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)\>\>

###### Throws <a href="#throws-7" id="throws-7"></a>

### listApps() <a href="#listapps-2" id="listapps-2"></a>

```ts
listApps(requestParameters: ListAppsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<AppHeaderCollection>
```

Retrieve all accessible applications
List of applications

###### Parameters <a href="#parameters-113" id="parameters-113"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListAppsRequest`](../../../api/management-sdk/globals.md#listappsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-128" id="returns-128"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)\>

### listAppsRaw() <a href="#listappsraw-2" id="listappsraw-2"></a>

```ts
listAppsRaw(requestParameters: ListAppsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<AppHeaderCollection>>
```

Retrieve all accessible applications

###### Parameters <a href="#parameters-114" id="parameters-114"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListAppsRequest`](../../../api/management-sdk/globals.md#listappsrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-129" id="returns-129"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)\>\>

###### Throws <a href="#throws-8" id="throws-8"></a>

### listEnvironments() <a href="#listenvironments-2" id="listenvironments-2"></a>

```ts
listEnvironments(requestParameters: ListEnvironmentsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<EnvironmentHeaderCollection>
```

Retrieve all environments for a specific application
List environments for application

###### Parameters <a href="#parameters-115" id="parameters-115"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListEnvironmentsRequest`](../../../api/management-sdk/globals.md#listenvironmentsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-130" id="returns-130"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)\>

### listEnvironmentsRaw() <a href="#listenvironmentsraw-2" id="listenvironmentsraw-2"></a>

```ts
listEnvironmentsRaw(requestParameters: ListEnvironmentsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<EnvironmentHeaderCollection>>
```

Retrieve all environments for a specific application

###### Parameters <a href="#parameters-116" id="parameters-116"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListEnvironmentsRequest`](../../../api/management-sdk/globals.md#listenvironmentsrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-131" id="returns-131"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)\>\>

###### Throws <a href="#throws-9" id="throws-9"></a>

### listFlags() <a href="#listflags-2" id="listflags-2"></a>

```ts
listFlags(requestParameters: ListFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<FlagHeaderCollection>
```

Retrieve all flags for a specific application
List flags for application

###### Parameters <a href="#parameters-117" id="parameters-117"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListFlagsRequest`](../../../api/management-sdk/globals.md#listflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-132" id="returns-132"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)\>

### listFlagsRaw() <a href="#listflagsraw-2" id="listflagsraw-2"></a>

```ts
listFlagsRaw(requestParameters: ListFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<FlagHeaderCollection>>
```

Retrieve all flags for a specific application

###### Parameters <a href="#parameters-118" id="parameters-118"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`ListFlagsRequest`](../../../api/management-sdk/globals.md#listflagsrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-133" id="returns-133"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)\>\>

###### Throws <a href="#throws-10" id="throws-10"></a>

### updateCompanyFlags() <a href="#updatecompanyflags-2" id="updatecompanyflags-2"></a>

```ts
updateCompanyFlags(requestParameters: UpdateCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpdateEntityFlagsResponse>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a company in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a company

###### Parameters <a href="#parameters-119" id="parameters-119"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateCompanyFlagsRequest`](../../../api/management-sdk/globals.md#updatecompanyflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-134" id="returns-134"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>

### updateCompanyFlagsRaw() <a href="#updatecompanyflagsraw-2" id="updatecompanyflagsraw-2"></a>

```ts
updateCompanyFlagsRaw(requestParameters: UpdateCompanyFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpdateEntityFlagsResponse>>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a company in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.

###### Parameters <a href="#parameters-120" id="parameters-120"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateCompanyFlagsRequest`](../../../api/management-sdk/globals.md#updatecompanyflagsrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-135" id="returns-135"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>\>

###### Throws <a href="#throws-11" id="throws-11"></a>

### updateFlag() <a href="#updateflag-2" id="updateflag-2"></a>

```ts
updateFlag(requestParameters: UpdateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<CreateFlag200Response>
```

Supply exactly one of `flagId` or `flagKey` and at least one field to update. Keys are case-sensitive and scoped to the app. Omitted fields are unchanged. All changes are atomic.  `write:flag` allows `name`, `description`, `ownerUserId`, `ownerEmail` and `permanent`. `write:flag:targeting` allows `isArchived`, `secret`, `optInEnabled`, `stageId` and `targeting`. Every supplied field requires its scope, even for unchanged values. Mixed updates require both scopes.  Set `optInEnabled` to true or false on a public Boolean flag to toggle end-user opt-in across all environments, including production. This does not change targeting modes. Opt-ins stay inactive where targeting is `none`. Disabling preserves memberships; re-enabling restores their effect. A flag cannot be both secret and opt-in enabled.  For an active Boolean flag, set `targeting.mode` to `everyone` or `none` in `targeting.envId`. Saved targets, rules and opt-ins are preserved. Stage and visibility changes affect all environments, including production. Changing stage does not apply its targeting template. Archive or unarchive separately from targeting changes.  Omit `targeting.expectedVersion` to apply the mode to the latest configuration, or pass the version from `getFlagTargeting` to reject concurrent edits. The response includes the current flag-state version for each environment, not the targeting version.
Update a flag

###### Parameters <a href="#parameters-121" id="parameters-121"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateFlagOperationRequest`](../../../api/management-sdk/globals.md#updateflagoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-136" id="returns-136"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>

### updateFlagRaw() <a href="#updateflagraw-2" id="updateflagraw-2"></a>

```ts
updateFlagRaw(requestParameters: UpdateFlagOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<CreateFlag200Response>>
```

Supply exactly one of `flagId` or `flagKey` and at least one field to update. Keys are case-sensitive and scoped to the app. Omitted fields are unchanged. All changes are atomic.  `write:flag` allows `name`, `description`, `ownerUserId`, `ownerEmail` and `permanent`. `write:flag:targeting` allows `isArchived`, `secret`, `optInEnabled`, `stageId` and `targeting`. Every supplied field requires its scope, even for unchanged values. Mixed updates require both scopes.  Set `optInEnabled` to true or false on a public Boolean flag to toggle end-user opt-in across all environments, including production. This does not change targeting modes. Opt-ins stay inactive where targeting is `none`. Disabling preserves memberships; re-enabling restores their effect. A flag cannot be both secret and opt-in enabled.  For an active Boolean flag, set `targeting.mode` to `everyone` or `none` in `targeting.envId`. Saved targets, rules and opt-ins are preserved. Stage and visibility changes affect all environments, including production. Changing stage does not apply its targeting template. Archive or unarchive separately from targeting changes.  Omit `targeting.expectedVersion` to apply the mode to the latest configuration, or pass the version from `getFlagTargeting` to reject concurrent edits. The response includes the current flag-state version for each environment, not the targeting version.

###### Parameters <a href="#parameters-122" id="parameters-122"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateFlagOperationRequest`](../../../api/management-sdk/globals.md#updateflagoperationrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-137" id="returns-137"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)\>\>

###### Throws <a href="#throws-12" id="throws-12"></a>

### updateUserFlags() <a href="#updateuserflags-2" id="updateuserflags-2"></a>

```ts
updateUserFlags(requestParameters: UpdateUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpdateEntityFlagsResponse>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a user in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.
Update flag targeting for a user

###### Parameters <a href="#parameters-123" id="parameters-123"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateUserFlagsRequest`](../../../api/management-sdk/globals.md#updateuserflagsrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-138" id="returns-138"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>

### updateUserFlagsRaw() <a href="#updateuserflagsraw-2" id="updateuserflagsraw-2"></a>

```ts
updateUserFlagsRaw(requestParameters: UpdateUserFlagsRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpdateEntityFlagsResponse>>
```

Add (`true`) or remove (`null`) specific Boolean flag assignments for a user in an environment. Requires `write:flag:targeting`. Returns the environment flag-state version containing the completed update.

###### Parameters <a href="#parameters-124" id="parameters-124"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpdateUserFlagsRequest`](../../../api/management-sdk/globals.md#updateuserflagsrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-139" id="returns-139"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)\>\>

###### Throws <a href="#throws-13" id="throws-13"></a>

### upsertCompany() <a href="#upsertcompany-2" id="upsertcompany-2"></a>

```ts
upsertCompany(requestParameters: UpsertCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpsertCompany200Response>
```

Synchronously create or update a company in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name and avatar attributes also update the corresponding company fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New companies may omit all fields. When this request succeeds, a subsequent company targeting request can read the company. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a company

###### Parameters <a href="#parameters-125" id="parameters-125"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertCompanyOperationRequest`](../../../api/management-sdk/globals.md#upsertcompanyoperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-140" id="returns-140"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)\>

### upsertCompanyRaw() <a href="#upsertcompanyraw-2" id="upsertcompanyraw-2"></a>

```ts
upsertCompanyRaw(requestParameters: UpsertCompanyOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpsertCompany200Response>>
```

Synchronously create or update a company in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name and avatar attributes also update the corresponding company fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New companies may omit all fields. When this request succeeds, a subsequent company targeting request can read the company. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.

###### Parameters <a href="#parameters-126" id="parameters-126"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertCompanyOperationRequest`](../../../api/management-sdk/globals.md#upsertcompanyoperationrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-141" id="returns-141"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)\>\>

###### Throws <a href="#throws-14" id="throws-14"></a>

### upsertUser() <a href="#upsertuser-2" id="upsertuser-2"></a>

```ts
upsertUser(requestParameters: UpsertUserOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<UpsertUser200Response>
```

Synchronously create or update a user in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name, email, and avatar attributes also update the corresponding user fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New users may omit all fields. When this request succeeds, a subsequent user targeting request can read the user. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.
Create or update a user

###### Parameters <a href="#parameters-127" id="parameters-127"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertUserOperationRequest`](../../../api/management-sdk/globals.md#upsertuseroperationrequest)

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-142" id="returns-142"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)\>

### upsertUserRaw() <a href="#upsertuserraw-2" id="upsertuserraw-2"></a>

```ts
upsertUserRaw(requestParameters: UpsertUserOperationRequest, initOverrides?: RequestInit | InitOverrideFunction): Promise<ApiResponse<UpsertUser200Response>>
```

Synchronously create or update a user in an environment. Requires the `write:entities` API key scope or admin member access. This scope also grants deletion through the corresponding entity DELETE endpoints, but does not grant membership changes or flag targeting; grant `write:flag:targeting` separately to assign flags and `read` for GET requests. Attributes accept JSON values and are normalized and merged using the same rules as ingestion. Recognized name, email, and avatar attributes also update the corresponding user fields; top-level `name` takes precedence over name attributes. Omitting a field preserves its existing value. New users may omit all fields. When this request succeeds, a subsequent user targeting request can read the user. Flag configuration propagation to SDKs is independent. Delayed ingestion writes may later replace overlapping values because the last database writer wins.

###### Parameters <a href="#parameters-128" id="parameters-128"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestParameters`

</td>
<td>

[`UpsertUserOperationRequest`](../../../api/management-sdk/globals.md#upsertuseroperationrequest)

</td>
<td>

Request parameters for this operation.

</td>
</tr>
<tr>
<td>

`initOverrides`?

</td>
<td>

`RequestInit` \| [`InitOverrideFunction`](../../../api/management-sdk/globals.md#initoverridefunction)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-143" id="returns-143"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ApiResponse`](../../../api/management-sdk/globals.md#apiresponset)\<[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)\>\>

###### Throws <a href="#throws-15" id="throws-15"></a>

***

### DeleteCompanyOperationRequest <a href="#deletecompanyoperationrequest" id="deletecompanyoperationrequest"></a>

DeleteCompanyRequest

#### Extends <a href="#extends-7" id="extends-7"></a>

- [`DeleteCompanyRequest`](../../../api/management-sdk/globals.md#deletecompanyrequest)

#### Properties <a href="#properties-21" id="properties-21"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-1"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="companyid"></a> `companyId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="deleteusers"></a> `deleteUsers?`

</td>
<td>

`boolean`

</td>
</tr>
<tr>
<td>

<a id="envid"></a> `envId`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### DeleteCompanyRequest <a href="#deletecompanyrequest" id="deletecompanyrequest"></a>

DeleteCompanyRequest

#### Extended by <a href="#extended-by-3" id="extended-by-3"></a>

- [`DeleteCompanyOperationRequest`](../../../api/management-sdk/globals.md#deletecompanyoperationrequest)

#### Properties <a href="#properties-22" id="properties-22"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="deleteusers-1"></a> `deleteUsers?`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

***

### DeleteUserRequest <a href="#deleteuserrequest" id="deleteuserrequest"></a>

#### Properties <a href="#properties-23" id="properties-23"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-2"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="envid-1"></a> `envId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="userid"></a> `userId`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterConstant <a href="#effectiveflagfilterconstant" id="effectiveflagfilterconstant"></a>

EffectiveFlagFilterConstant

#### Properties <a href="#properties-24" id="properties-24"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type"></a> `type`

</td>
<td>

`"constant"`

</td>
</tr>
<tr>
<td>

<a id="value-5"></a> `value`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterContext <a href="#effectiveflagfiltercontext" id="effectiveflagfiltercontext"></a>

EffectiveFlagFilterContext

#### Properties <a href="#properties-25" id="properties-25"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="field-1"></a> `field`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="operator"></a> `operator`

</td>
<td>

[`EffectiveFlagFilterContextOperatorEnum`](../../../api/management-sdk/globals.md#effectiveflagfiltercontextoperatorenum)

</td>
</tr>
<tr>
<td>

<a id="type-1"></a> `type`

</td>
<td>

`"context"`

</td>
</tr>
<tr>
<td>

<a id="values"></a> `values?`

</td>
<td>

`string`[]

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterGroup <a href="#effectiveflagfiltergroup" id="effectiveflagfiltergroup"></a>

EffectiveFlagFilterGroup

#### Properties <a href="#properties-26" id="properties-26"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="filters"></a> `filters`

</td>
<td>

[`EffectiveFlagFilter`](../../../api/management-sdk/globals.md#effectiveflagfilter)[]

</td>
</tr>
<tr>
<td>

<a id="operator-1"></a> `operator`

</td>
<td>

[`EffectiveFlagFilterGroupOperatorEnum`](../../../api/management-sdk/globals.md#effectiveflagfiltergroupoperatorenum)

</td>
</tr>
<tr>
<td>

<a id="type-2"></a> `type`

</td>
<td>

`"group"`

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterNegation <a href="#effectiveflagfilternegation" id="effectiveflagfilternegation"></a>

EffectiveFlagFilterNegation

#### Properties <a href="#properties-27" id="properties-27"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="filter"></a> `filter`

</td>
<td>

[`EffectiveFlagFilter`](../../../api/management-sdk/globals.md#effectiveflagfilter)

</td>
</tr>
<tr>
<td>

<a id="type-3"></a> `type`

</td>
<td>

`"negation"`

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterRolloutPercentage <a href="#effectiveflagfilterrolloutpercentage" id="effectiveflagfilterrolloutpercentage"></a>

EffectiveFlagFilterRolloutPercentage

#### Properties <a href="#properties-28" id="properties-28"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="key-3"></a> `key`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="partialrolloutattribute"></a> `partialRolloutAttribute`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="partialrolloutthreshold"></a> `partialRolloutThreshold`

</td>
<td>

`number`

</td>
</tr>
<tr>
<td>

<a id="type-4"></a> `type`

</td>
<td>

`"rolloutPercentage"`

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagRule <a href="#effectiveflagrule" id="effectiveflagrule"></a>

One independent enable rule; a flag is enabled if any rule matches
 EffectiveFlagRule

#### Properties <a href="#properties-29" id="properties-29"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="filter-1"></a> `filter`

</td>
<td>

[`EffectiveFlagFilter`](../../../api/management-sdk/globals.md#effectiveflagfilter)

</td>
</tr>
</tbody>
</table>

***

### EntityFlag <a href="#entityflag" id="entityflag"></a>

Flag information with enabled status for an entity
 EntityFlag

#### Properties <a href="#properties-30" id="properties-30"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="createdat-1"></a> `createdAt`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was created

</td>
</tr>
<tr>
<td>

<a id="exposurecount"></a> `exposureCount`

</td>
<td>

`number`

</td>
<td>

Number of times the entity was exposed to this flag

</td>
</tr>
<tr>
<td>

<a id="firstexposureat"></a> `firstExposureAt`

</td>
<td>

`null` \| `string`

</td>
<td>

First time the entity was exposed to this flag

</td>
</tr>
<tr>
<td>

<a id="firsttrackat"></a> `firstTrackAt`

</td>
<td>

`null` \| `string`

</td>
<td>

First time a track event was recorded for this flag

</td>
</tr>
<tr>
<td>

<a id="id-3"></a> `id`

</td>
<td>

`string`

</td>
<td>

Flag ID

</td>
</tr>
<tr>
<td>

<a id="key-4"></a> `key`

</td>
<td>

`string`

</td>
<td>

Unique flag key

</td>
</tr>
<tr>
<td>

<a id="lastcheckat-1"></a> `lastCheckAt`

</td>
<td>

`null` \| `string`

</td>
<td>

Last time the flag was checked for this entity

</td>
</tr>
<tr>
<td>

<a id="lastexposureat"></a> `lastExposureAt`

</td>
<td>

`null` \| `string`

</td>
<td>

Last time the entity was exposed to this flag

</td>
</tr>
<tr>
<td>

<a id="lasttrackat-1"></a> `lastTrackAt`

</td>
<td>

`null` \| `string`

</td>
<td>

Last time a track event was recorded for this flag

</td>
</tr>
<tr>
<td>

<a id="name-9"></a> `name`

</td>
<td>

`string`

</td>
<td>

Flag name

</td>
</tr>
<tr>
<td>

<a id="specifictargetvalue"></a> `specificTargetValue`

</td>
<td>

`null` \| `boolean`

</td>
<td>

Saved explicit assignment, or null if absent. May be true while value is false when targeting is No one. This is configuration metadata, not an effective-access override.

</td>
</tr>
<tr>
<td>

<a id="trackcount"></a> `trackCount`

</td>
<td>

`number`

</td>
<td>

Number of track events for this flag

</td>
</tr>
<tr>
<td>

<a id="value-6"></a> `value`

</td>
<td>

`boolean`

</td>
<td>

Evaluated enabled state using current runtime rules and stored entity attributes, not the last SDK result or a default value. Company checks supply only company context. User checks supply user context and also check each stored company membership; no other/request context is supplied. Stored attributes and context may differ from a live SDK request.

</td>
</tr>
</tbody>
</table>

***

### EntityFlagsResponse <a href="#entityflagsresponse" id="entityflagsresponse"></a>

Response containing flags for an entity
 EntityFlagsResponse

#### Properties <a href="#properties-31" id="properties-31"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="data-1"></a> `data`

</td>
<td>

[`EntityFlag`](../../../api/management-sdk/globals.md#entityflag)[]

</td>
<td>

List of flags with their enabled status

</td>
</tr>
<tr>
<td>

<a id="pageindex"></a> `pageIndex`

</td>
<td>

`number`

</td>
<td>

Page index

</td>
</tr>
<tr>
<td>

<a id="pagesize"></a> `pageSize`

</td>
<td>

`number`

</td>
<td>

Page size

</td>
</tr>
<tr>
<td>

<a id="totalcount"></a> `totalCount`

</td>
<td>

`number`

</td>
<td>

Total number of flags

</td>
</tr>
</tbody>
</table>

***

### EntityFlagUpdate <a href="#entityflagupdate" id="entityflagupdate"></a>

Update for a single flag's explicit targeting override
 EntityFlagUpdate

#### Properties <a href="#properties-32" id="properties-32"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="flagkey"></a> `flagKey`

</td>
<td>

`string`

</td>
<td>

Unique flag key

</td>
</tr>
<tr>
<td>

<a id="specifictargetvalue-1"></a> `specificTargetValue`

</td>
<td>

`null` \| `true`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### Environment <a href="#environment" id="environment"></a>

Environment details
 Environment

#### Properties <a href="#properties-33" id="properties-33"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="flagstateversion"></a> `flagStateVersion`

</td>
<td>

`number`

</td>
<td>

Environment version incremented when flag state changes

</td>
</tr>
<tr>
<td>

<a id="id-4"></a> `id`

</td>
<td>

`string`

</td>
<td>

Environment identifier

</td>
</tr>
<tr>
<td>

<a id="isproduction"></a> `isProduction`

</td>
<td>

`boolean`

</td>
<td>

Whether the environment is a production environment

</td>
</tr>
<tr>
<td>

<a id="name-10"></a> `name`

</td>
<td>

`string`

</td>
<td>

Environment name

</td>
</tr>
<tr>
<td>

<a id="order"></a> `order`

</td>
<td>

`number`

</td>
<td>

Environment order in the app (zero-indexed)

</td>
</tr>
<tr>
<td>

<a id="sdkaccess"></a> `sdkAccess`

</td>
<td>

[`EnvironmentSdkAccess`](../../../api/management-sdk/globals.md#environmentsdkaccess)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### EnvironmentHeader <a href="#environmentheader" id="environmentheader"></a>

Basic environment information
 EnvironmentHeader

#### Properties <a href="#properties-34" id="properties-34"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="flagstateversion-1"></a> `flagStateVersion`

</td>
<td>

`number`

</td>
<td>

Environment version incremented when flag state changes

</td>
</tr>
<tr>
<td>

<a id="id-5"></a> `id`

</td>
<td>

`string`

</td>
<td>

Environment identifier

</td>
</tr>
<tr>
<td>

<a id="isproduction-1"></a> `isProduction`

</td>
<td>

`boolean`

</td>
<td>

Whether the environment is a production environment

</td>
</tr>
<tr>
<td>

<a id="name-11"></a> `name`

</td>
<td>

`string`

</td>
<td>

Environment name

</td>
</tr>
<tr>
<td>

<a id="order-1"></a> `order`

</td>
<td>

`number`

</td>
<td>

Environment order in the app (zero-indexed)

</td>
</tr>
</tbody>
</table>

***

### EnvironmentHeaderCollection <a href="#environmentheadercollection" id="environmentheadercollection"></a>

Collection of Basic environment information
 EnvironmentHeaderCollection

#### Properties <a href="#properties-35" id="properties-35"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="data-2"></a> `data`

</td>
<td>

[`EnvironmentHeader`](../../../api/management-sdk/globals.md#environmentheader)[]

</td>
<td>

The individual items in the collection

</td>
</tr>
<tr>
<td>

<a id="sortby"></a> `sortBy`

</td>
<td>

[`EnvironmentHeaderSortByColumn`](../../../api/management-sdk/globals.md#environmentheadersortbycolumn)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="sortorder"></a> `sortOrder`

</td>
<td>

[`SortOrder`](../../../api/management-sdk/globals.md#sortorder)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### EnvironmentSdkAccess <a href="#environmentsdkaccess" id="environmentsdkaccess"></a>

SDK access details
 EnvironmentSdkAccess

#### Properties <a href="#properties-36" id="properties-36"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="publishablekey"></a> `publishableKey`

</td>
<td>

`string`

</td>
<td>

Publishable key

</td>
</tr>
<tr>
<td>

<a id="secretkey"></a> `secretKey`

</td>
<td>

`string`

</td>
<td>

Secret key

</td>
</tr>
</tbody>
</table>

***

### ErrorContext <a href="#errorcontext" id="errorcontext"></a>

#### Properties <a href="#properties-37" id="properties-37"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="error"></a> `error`

</td>
<td>

`unknown`

</td>
</tr>
<tr>
<td>

<a id="fetch"></a> `fetch`

</td>
<td>

(`input`: `RequestInfo` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL), `init`?: `RequestInit`) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

</td>
</tr>
<tr>
<td>

<a id="init"></a> `init`

</td>
<td>

`RequestInit`

</td>
</tr>
<tr>
<td>

<a id="response-1"></a> `response?`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
<tr>
<td>

<a id="url"></a> `url`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### ErrorResponse <a href="#errorresponse" id="errorresponse"></a>

The error response, including individual issues, if applicable
 ErrorResponse

#### Properties <a href="#properties-38" id="properties-38"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="error-1"></a> `error`

</td>
<td>

[`ErrorResponseError`](../../../api/management-sdk/globals.md#errorresponseerror)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="issues"></a> `issues?`

</td>
<td>

\{\}

</td>
<td>

Individual validation issues, if applicable

</td>
</tr>
</tbody>
</table>

***

### ErrorResponseError <a href="#errorresponseerror" id="errorresponseerror"></a>

The error
 ErrorResponseError

#### Properties <a href="#properties-39" id="properties-39"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="code-1"></a> `code`

</td>
<td>

[`ErrorResponseErrorCodeEnum`](../../../api/management-sdk/globals.md#errorresponseerrorcodeenum)

</td>
<td>

Error code

</td>
</tr>
<tr>
<td>

<a id="message-4"></a> `message`

</td>
<td>

`string`

</td>
<td>

Human readable error message

</td>
</tr>
</tbody>
</table>

***

### FetchParams <a href="#fetchparams" id="fetchparams"></a>

#### Properties <a href="#properties-40" id="properties-40"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="init-1"></a> `init`

</td>
<td>

`RequestInit`

</td>
</tr>
<tr>
<td>

<a id="url-1"></a> `url`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### FlagHeader <a href="#flagheader" id="flagheader"></a>

Basic flag information
 FlagHeader

#### Properties <a href="#properties-41" id="properties-41"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="archived-1"></a> `archived`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is archived

</td>
</tr>
<tr>
<td>

<a id="coderefscleanedup-1"></a> `codeRefsCleanedUp`

</td>
<td>

`boolean`

</td>
<td>

Whether code references for this flag have been cleaned up

</td>
</tr>
<tr>
<td>

<a id="coderefsmarkedcleanat-1"></a> `codeRefsMarkedCleanAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when code references were marked as cleaned up

</td>
</tr>
<tr>
<td>

<a id="coderefsmarkedcleanusername-1"></a> `codeRefsMarkedCleanUserName?`

</td>
<td>

`string`

</td>
<td>

Name of the user who marked code references as cleaned up

</td>
</tr>
<tr>
<td>

<a id="createdat-2"></a> `createdAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was created

</td>
</tr>
<tr>
<td>

<a id="description-3"></a> `description?`

</td>
<td>

`string`

</td>
<td>

Flag description

</td>
</tr>
<tr>
<td>

<a id="flagtype-3"></a> `flagType`

</td>
<td>

[`FlagType`](../../../api/management-sdk/globals.md#flagtype)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="id-6"></a> `id`

</td>
<td>

`string`

</td>
<td>

Flag ID

</td>
</tr>
<tr>
<td>

<a id="key-5"></a> `key`

</td>
<td>

`string`

</td>
<td>

Unique flag key

</td>
</tr>
<tr>
<td>

<a id="lastcheckat-2"></a> `lastCheckAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was last checked

</td>
</tr>
<tr>
<td>

<a id="lasttrackat-2"></a> `lastTrackAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was last tracked

</td>
</tr>
<tr>
<td>

<a id="name-12"></a> `name`

</td>
<td>

`string`

</td>
<td>

Flag name

</td>
</tr>
<tr>
<td>

<a id="norecentchecks-1"></a> `noRecentChecks`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag has no recent access checks

</td>
</tr>
<tr>
<td>

<a id="optinenabled-1"></a> `optInEnabled`

</td>
<td>

`boolean`

</td>
<td>

Flag-wide end-user opt-in setting. Opt-ins are inactive in environments targeting no one.

</td>
</tr>
<tr>
<td>

<a id="owner-1"></a> `owner?`

</td>
<td>

[`ReflagUserHeader`](../../../api/management-sdk/globals.md#reflaguserheader)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="permanent-3"></a> `permanent`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is permanent

</td>
</tr>
<tr>
<td>

<a id="rolledouttoeveryoneat-1"></a> `rolledOutToEveryoneAt?`

</td>
<td>

`string`

</td>
<td>

Timestamp when the flag was rolled out to everyone

</td>
</tr>
<tr>
<td>

<a id="stage-1"></a> `stage?`

</td>
<td>

[`StageHeader`](../../../api/management-sdk/globals.md#stageheader)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="stale-1"></a> `stale`

</td>
<td>

`boolean`

</td>
<td>

Whether the flag is stale

</td>
</tr>
</tbody>
</table>

***

### FlagHeaderCollection <a href="#flagheadercollection" id="flagheadercollection"></a>

Collection response containing flags
 FlagHeaderCollection

#### Properties <a href="#properties-42" id="properties-42"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="data-3"></a> `data`

</td>
<td>

[`FlagHeader`](../../../api/management-sdk/globals.md#flagheader)[]

</td>
<td>

Page of the collection of flags

</td>
</tr>
<tr>
<td>

<a id="pageindex-1"></a> `pageIndex`

</td>
<td>

`number`

</td>
<td>

Page index

</td>
</tr>
<tr>
<td>

<a id="pagesize-1"></a> `pageSize`

</td>
<td>

`number`

</td>
<td>

Page size

</td>
</tr>
<tr>
<td>

<a id="sortby-1"></a> `sortBy`

</td>
<td>

[`FlagHeaderCollectionSortByEnum`](../../../api/management-sdk/globals.md#flagheadercollectionsortbyenum)

</td>
<td>

Sort by

</td>
</tr>
<tr>
<td>

<a id="sortorder-1"></a> `sortOrder`

</td>
<td>

[`SortOrder`](../../../api/management-sdk/globals.md#sortorder)

</td>
<td>

Sort order

</td>
</tr>
<tr>
<td>

<a id="totalcount-1"></a> `totalCount`

</td>
<td>

`number`

</td>
<td>

Total number of flags in collection

</td>
</tr>
</tbody>
</table>

***

### FlagTargeting <a href="#flagtargeting" id="flagtargeting"></a>

Flag targeting information and its audience
 FlagTargeting

#### Properties <a href="#properties-43" id="properties-43"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="effectiverules"></a> `effectiveRules`

</td>
<td>

[`EffectiveFlagRule`](../../../api/management-sdk/globals.md#effectiveflagrule)[]

</td>
<td>

Compiled runtime enable rules, including active opt-ins, with segment and flag references resolved. Rules are evaluated independently (OR), not as one combined rule. Empty for No one, archived flags, or a configuration with no enable rules. Uses the same authored snapshot as version; does not guarantee SDK propagation or reproduce a live SDK context.

</td>
</tr>
<tr>
<td>

<a id="flagkey-1"></a> `flagKey`

</td>
<td>

`string`

</td>
<td>

Unique flag key

</td>
</tr>
<tr>
<td>

<a id="specifictargets"></a> `specificTargets`

</td>
<td>

\{\}

</td>
<td>

Saved explicit assignments, preserved even when inactive. Use targetingMode and effectiveRules to interpret effective targeting, not list membership alone.

</td>
</tr>
<tr>
<td>

<a id="targetingmode"></a> `targetingMode`

</td>
<td>

[`FlagTargetingTargetingModeEnum`](../../../api/management-sdk/globals.md#flagtargetingtargetingmodeenum)

</td>
<td>

Authored targeting mode. Saved specific targets are inactive when this is none and are not required when it is everyone.

</td>
</tr>
<tr>
<td>

<a id="updatedat"></a> `updatedAt`

</td>
<td>

[`Date`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date)

</td>
<td>

Last time the targeting was updated

</td>
</tr>
<tr>
<td>

<a id="version"></a> `version`

</td>
<td>

`number`

</td>
<td>

Flag targeting version

</td>
</tr>
</tbody>
</table>

***

### FlagValueTargeting <a href="#flagvaluetargeting" id="flagvaluetargeting"></a>

Flag targeting value and its audience
 FlagValueTargeting

#### Properties <a href="#properties-44" id="properties-44"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="companyids"></a> `companyIds`

</td>
<td>

`string`[]

</td>
<td>

Companies that were explicitly given the value

</td>
</tr>
<tr>
<td>

<a id="userids"></a> `userIds`

</td>
<td>

`string`[]

</td>
<td>

Users that were explicitly given the value

</td>
</tr>
</tbody>
</table>

***

### GetAppRequest <a href="#getapprequest" id="getapprequest"></a>

#### Properties <a href="#properties-45" id="properties-45"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-3"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### GetCompanyFlagsRequest <a href="#getcompanyflagsrequest" id="getcompanyflagsrequest"></a>

#### Properties <a href="#properties-46" id="properties-46"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-4"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="companyid-1"></a> `companyId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="envid-2"></a> `envId`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### GetEnvironmentRequest <a href="#getenvironmentrequest" id="getenvironmentrequest"></a>

#### Properties <a href="#properties-47" id="properties-47"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-5"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="envid-3"></a> `envId`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### GetFlagTargetingRequest <a href="#getflagtargetingrequest" id="getflagtargetingrequest"></a>

#### Properties <a href="#properties-48" id="properties-48"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-6"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="envid-4"></a> `envId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="flagkey-2"></a> `flagKey`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### GetUserFlagsRequest <a href="#getuserflagsrequest" id="getuserflagsrequest"></a>

#### Properties <a href="#properties-49" id="properties-49"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-7"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="envid-5"></a> `envId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="userid-1"></a> `userId`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### ListAppsRequest <a href="#listappsrequest" id="listappsrequest"></a>

#### Properties <a href="#properties-50" id="properties-50"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="orgid"></a> `orgId?`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### ListEnvironmentsRequest <a href="#listenvironmentsrequest" id="listenvironmentsrequest"></a>

#### Properties <a href="#properties-51" id="properties-51"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-8"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="sortby-2"></a> `sortBy?`

</td>
<td>

[`EnvironmentHeaderSortByColumn`](../../../api/management-sdk/globals.md#environmentheadersortbycolumn)

</td>
</tr>
<tr>
<td>

<a id="sortorder-2"></a> `sortOrder?`

</td>
<td>

[`SortOrder`](../../../api/management-sdk/globals.md#sortorder)

</td>
</tr>
</tbody>
</table>

***

### ListFlagsRequest <a href="#listflagsrequest" id="listflagsrequest"></a>

#### Properties <a href="#properties-52" id="properties-52"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-9"></a> `appId`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### Middleware <a href="#middleware" id="middleware"></a>

#### Methods <a href="#methods-13" id="methods-13"></a>

### onError()? <a href="#onerror" id="onerror"></a>

```ts
optional onError(context: ErrorContext): Promise<
  | void
| Response>
```

###### Parameters <a href="#parameters-129" id="parameters-129"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`context`

</td>
<td>

[`ErrorContext`](../../../api/management-sdk/globals.md#errorcontext)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-144" id="returns-144"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<
  \| `void`
  \| [`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

### post()? <a href="#post" id="post"></a>

```ts
optional post(context: ResponseContext): Promise<
  | void
| Response>
```

###### Parameters <a href="#parameters-130" id="parameters-130"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`context`

</td>
<td>

[`ResponseContext`](../../../api/management-sdk/globals.md#responsecontext)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-145" id="returns-145"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<
  \| `void`
  \| [`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

### pre()? <a href="#pre" id="pre"></a>

```ts
optional pre(context: RequestContext): Promise<void | FetchParams>
```

###### Parameters <a href="#parameters-131" id="parameters-131"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`context`

</td>
<td>

[`RequestContext`](../../../api/management-sdk/globals.md#requestcontext)

</td>
</tr>
</tbody>
</table>

###### Returns <a href="#returns-146" id="returns-146"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void` \| [`FetchParams`](../../../api/management-sdk/globals.md#fetchparams)\>

***

### OrgHeader <a href="#orgheader" id="orgheader"></a>

Organization's basic information
 OrgHeader

#### Properties <a href="#properties-53" id="properties-53"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="id-7"></a> `id`

</td>
<td>

`string`

</td>
<td>

Organization identifier

</td>
</tr>
<tr>
<td>

<a id="name-13"></a> `name`

</td>
<td>

`string`

</td>
<td>

Organization name

</td>
</tr>
</tbody>
</table>

***

### ReflagUserHeader <a href="#reflaguserheader" id="reflaguserheader"></a>

Reflag user's basic information
 ReflagUserHeader

#### Properties <a href="#properties-54" id="properties-54"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="avatarurl"></a> `avatarUrl?`

</td>
<td>

`string`

</td>
<td>

User's avatar URL

</td>
</tr>
<tr>
<td>

<a id="email"></a> `email`

</td>
<td>

`string`

</td>
<td>

User's email

</td>
</tr>
<tr>
<td>

<a id="id-8"></a> `id`

</td>
<td>

`string`

</td>
<td>

Reflag user identifier

</td>
</tr>
<tr>
<td>

<a id="name-14"></a> `name`

</td>
<td>

`string`

</td>
<td>

User's name

</td>
</tr>
</tbody>
</table>

***

### RequestContext <a href="#requestcontext" id="requestcontext"></a>

#### Properties <a href="#properties-55" id="properties-55"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="fetch-1"></a> `fetch`

</td>
<td>

(`input`: `RequestInfo` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL), `init`?: `RequestInit`) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

</td>
</tr>
<tr>
<td>

<a id="init-2"></a> `init`

</td>
<td>

`RequestInit`

</td>
</tr>
<tr>
<td>

<a id="url-2"></a> `url`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### RequestOpts <a href="#requestopts" id="requestopts"></a>

#### Properties <a href="#properties-56" id="properties-56"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="body"></a> `body?`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

<a id="headers-2"></a> `headers`

</td>
<td>

[`HTTPHeaders`](../../../api/management-sdk/globals.md#httpheaders)

</td>
</tr>
<tr>
<td>

<a id="method"></a> `method`

</td>
<td>

[`HTTPMethod`](../../../api/management-sdk/globals.md#httpmethod)

</td>
</tr>
<tr>
<td>

<a id="path"></a> `path`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

<a id="query"></a> `query?`

</td>
<td>

[`HTTPQuery`](../../../api/management-sdk/globals.md#httpquery)

</td>
</tr>
</tbody>
</table>

***

### ResponseContext <a href="#responsecontext" id="responsecontext"></a>

#### Properties <a href="#properties-57" id="properties-57"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="fetch-2"></a> `fetch`

</td>
<td>

(`input`: `RequestInfo` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL), `init`?: `RequestInit`) => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Response`](https://developer.mozilla.org/docs/Web/API/Response)\>

</td>
</tr>
<tr>
<td>

<a id="init-3"></a> `init`

</td>
<td>

`RequestInit`

</td>
</tr>
<tr>
<td>

<a id="response-2"></a> `response`

</td>
<td>

[`Response`](https://developer.mozilla.org/docs/Web/API/Response)

</td>
</tr>
<tr>
<td>

<a id="url-3"></a> `url`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### ResponseTransformer()\<T\> <a href="#responsetransformert" id="responsetransformert"></a>

#### Type Parameters <a href="#type-parameters-11" id="type-parameters-11"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T`

</td>
</tr>
</tbody>
</table>

```ts
interface ResponseTransformer(json: any): T
```

#### Parameters <a href="#parameters-132" id="parameters-132"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-147" id="returns-147"></a>

`T`

***

### Schema0 <a href="#schema0" id="schema0"></a>

Schema0

***

### Schema1 <a href="#schema1" id="schema1"></a>

Schema1

***

### SegmentHeader <a href="#segmentheader" id="segmentheader"></a>

Segment's basic information
 SegmentHeader

#### Properties <a href="#properties-58" id="properties-58"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="id-9"></a> `id`

</td>
<td>

`string`

</td>
<td>

Segment identifier

</td>
</tr>
<tr>
<td>

<a id="name-15"></a> `name`

</td>
<td>

`string`

</td>
<td>

Segment name

</td>
</tr>
<tr>
<td>

<a id="type-5"></a> `type`

</td>
<td>

[`SegmentType`](../../../api/management-sdk/globals.md#segmenttype)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### StageHeader <a href="#stageheader" id="stageheader"></a>

Stage's basic information
 StageHeader

#### Properties <a href="#properties-59" id="properties-59"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="color"></a> `color`

</td>
<td>

`string`

</td>
<td>

Stage color (HTML color name or hex code)

</td>
</tr>
<tr>
<td>

<a id="id-10"></a> `id`

</td>
<td>

`string`

</td>
<td>

Stage identifier

</td>
</tr>
<tr>
<td>

<a id="name-16"></a> `name`

</td>
<td>

`string`

</td>
<td>

Stage name

</td>
</tr>
<tr>
<td>

<a id="order-2"></a> `order`

</td>
<td>

`number`

</td>
<td>

Stage order

</td>
</tr>
</tbody>
</table>

***

### UpdateCompanyFlagsRequest <a href="#updatecompanyflagsrequest" id="updatecompanyflagsrequest"></a>

Request body for updating flags for an entity
 UpdateEntityFlagsBody

#### Extends <a href="#extends-8" id="extends-8"></a>

- [`UpdateEntityFlagsBody`](../../../api/management-sdk/globals.md#updateentityflagsbody)

#### Properties <a href="#properties-60" id="properties-60"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-10"></a> `appId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="changedescription"></a> `changeDescription?`

</td>
<td>

`string`

</td>
<td>

Description of the change for audit history

</td>
</tr>
<tr>
<td>

<a id="companyid-2"></a> `companyId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="envid-6"></a> `envId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="notifications"></a> `notifications?`

</td>
<td>

[`UpdateEntityFlagsBodyNotificationsEnum`](../../../api/management-sdk/globals.md#updateentityflagsbodynotificationsenum)[]

</td>
<td>

Destination list for notifications about the change. Use [] to disable notifications. Omit to use configured defaults.

</td>
</tr>
<tr>
<td>

<a id="updates"></a> `updates`

</td>
<td>

[`EntityFlagUpdate`](../../../api/management-sdk/globals.md#entityflagupdate)[]

</td>
<td>

List of flag updates to apply

</td>
</tr>
</tbody>
</table>

***

### UpdateEntityFlagsBody <a href="#updateentityflagsbody" id="updateentityflagsbody"></a>

Request body for updating flags for an entity
 UpdateEntityFlagsBody

#### Extended by <a href="#extended-by-4" id="extended-by-4"></a>

- [`UpdateCompanyFlagsRequest`](../../../api/management-sdk/globals.md#updatecompanyflagsrequest)
- [`UpdateUserFlagsRequest`](../../../api/management-sdk/globals.md#updateuserflagsrequest)

#### Properties <a href="#properties-61" id="properties-61"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="changedescription-1"></a> `changeDescription?`

</td>
<td>

`string`

</td>
<td>

Description of the change for audit history

</td>
</tr>
<tr>
<td>

<a id="notifications-1"></a> `notifications?`

</td>
<td>

[`UpdateEntityFlagsBodyNotificationsEnum`](../../../api/management-sdk/globals.md#updateentityflagsbodynotificationsenum)[]

</td>
<td>

Destination list for notifications about the change. Use [] to disable notifications. Omit to use configured defaults.

</td>
</tr>
<tr>
<td>

<a id="updates-1"></a> `updates`

</td>
<td>

[`EntityFlagUpdate`](../../../api/management-sdk/globals.md#entityflagupdate)[]

</td>
<td>

List of flag updates to apply

</td>
</tr>
</tbody>
</table>

***

### UpdateEntityFlagsResponse <a href="#updateentityflagsresponse" id="updateentityflagsresponse"></a>

Updated entity flags and the environment flag-state version containing the change
 UpdateEntityFlagsResponse

#### Properties <a href="#properties-62" id="properties-62"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="data-4"></a> `data`

</td>
<td>

[`EntityFlag`](../../../api/management-sdk/globals.md#entityflag)[]

</td>
<td>

List of flags with their enabled status

</td>
</tr>
<tr>
<td>

<a id="flagstateversion-2"></a> `flagStateVersion`

</td>
<td>

`number`

</td>
<td>

Environment flag-state version containing the completed mutation

</td>
</tr>
<tr>
<td>

<a id="pageindex-2"></a> `pageIndex`

</td>
<td>

`number`

</td>
<td>

Page index

</td>
</tr>
<tr>
<td>

<a id="pagesize-2"></a> `pageSize`

</td>
<td>

`number`

</td>
<td>

Page size

</td>
</tr>
<tr>
<td>

<a id="totalcount-2"></a> `totalCount`

</td>
<td>

`number`

</td>
<td>

Total number of flags

</td>
</tr>
</tbody>
</table>

***

### UpdateFlagRequest <a href="#updateflagrequest" id="updateflagrequest"></a>

UpdateFlagRequest

#### Properties <a href="#properties-63" id="properties-63"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="description-4"></a> `description?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="isarchived"></a> `isArchived?`

</td>
<td>

`boolean`

</td>
<td>

True to archive, false to unarchive across all environments. Requires `write:flag:targeting`.

</td>
</tr>
<tr>
<td>

<a id="name-17"></a> `name?`

</td>
<td>

`string`

</td>
<td>

Flag name. Requires `write:flag`.

</td>
</tr>
<tr>
<td>

<a id="optinenabled-2"></a> `optInEnabled?`

</td>
<td>

`boolean`

</td>
<td>

Enable or disable end-user opt-in across all environments for a public Boolean flag. Preserves memberships and targeting modes. Requires `write:flag:targeting`.

</td>
</tr>
<tr>
<td>

<a id="owneremail-2"></a> `ownerEmail?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="owneruserid-2"></a> `ownerUserId?`

</td>
<td>

`null` \| `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="permanent-4"></a> `permanent?`

</td>
<td>

`boolean`

</td>
<td>

True for permanent, false for temporary. Temporary flags may be automatically archived if configured. Multivariate flags are always permanent. Requires `write:flag`.

</td>
</tr>
<tr>
<td>

<a id="secret-3"></a> `secret?`

</td>
<td>

`boolean`

</td>
<td>

True for server SDKs only, false to make the flag available to client SDKs too. Flags with end-user opt-in enabled cannot be secret. Requires `write:flag:targeting`.

</td>
</tr>
<tr>
<td>

<a id="stageid-2"></a> `stageId?`

</td>
<td>

`string`

</td>
<td>

Stage ID in this app for a Boolean flag. Does not apply the stage's targeting template or change rules. Cannot be cleared. Requires `write:flag:targeting`.

</td>
</tr>
<tr>
<td>

<a id="targeting"></a> `targeting?`

</td>
<td>

[`UpdateFlagRequestTargeting`](../../../api/management-sdk/globals.md#updateflagrequesttargeting)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### UpdateFlagRequestTargeting <a href="#updateflagrequesttargeting" id="updateflagrequesttargeting"></a>

Enable or disable an active Boolean flag in one environment without deleting saved targets or rules. Requires `write:flag:targeting`.
 UpdateFlagRequestTargeting

#### Properties <a href="#properties-64" id="properties-64"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="changedescription-2"></a> `changeDescription?`

</td>
<td>

`string`

</td>
<td>

Reason for the change, recorded in targeting history.

</td>
</tr>
<tr>
<td>

<a id="envid-7"></a> `envId`

</td>
<td>

`string`

</td>
<td>

Environment identifier

</td>
</tr>
<tr>
<td>

<a id="expectedversion"></a> `expectedVersion?`

</td>
<td>

`number`

</td>
<td>

Only apply the update if the version from getFlagTargeting still matches (0 if never saved). Omit to apply to the latest targeting. This is not flagStateVersion.

</td>
</tr>
<tr>
<td>

<a id="mode"></a> `mode`

</td>
<td>

[`UpdateFlagRequestTargetingModeEnum`](../../../api/management-sdk/globals.md#updateflagrequesttargetingmodeenum)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### UpdateUserFlagsRequest <a href="#updateuserflagsrequest" id="updateuserflagsrequest"></a>

Request body for updating flags for an entity
 UpdateEntityFlagsBody

#### Extends <a href="#extends-9" id="extends-9"></a>

- [`UpdateEntityFlagsBody`](../../../api/management-sdk/globals.md#updateentityflagsbody)

#### Properties <a href="#properties-65" id="properties-65"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-11"></a> `appId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="changedescription-3"></a> `changeDescription?`

</td>
<td>

`string`

</td>
<td>

Description of the change for audit history

</td>
</tr>
<tr>
<td>

<a id="envid-8"></a> `envId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="notifications-2"></a> `notifications?`

</td>
<td>

[`UpdateEntityFlagsBodyNotificationsEnum`](../../../api/management-sdk/globals.md#updateentityflagsbodynotificationsenum)[]

</td>
<td>

Destination list for notifications about the change. Use [] to disable notifications. Omit to use configured defaults.

</td>
</tr>
<tr>
<td>

<a id="updates-2"></a> `updates`

</td>
<td>

[`EntityFlagUpdate`](../../../api/management-sdk/globals.md#entityflagupdate)[]

</td>
<td>

List of flag updates to apply

</td>
</tr>
<tr>
<td>

<a id="userid-2"></a> `userId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### UpsertCompany200Response <a href="#upsertcompany200response" id="upsertcompany200response"></a>

UpsertCompany200Response

#### Properties <a href="#properties-66" id="properties-66"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="attributes"></a> `attributes?`

</td>
<td>

`null` \| \{\}

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="id-11"></a> `id`

</td>
<td>

`string`

</td>
<td>

Company ID within your application

</td>
</tr>
<tr>
<td>

<a id="name-18"></a> `name?`

</td>
<td>

`string`

</td>
<td>

Company name. Omit it to preserve an existing name; new companies may be unnamed.

</td>
</tr>
</tbody>
</table>

***

### UpsertCompanyOperationRequest <a href="#upsertcompanyoperationrequest" id="upsertcompanyoperationrequest"></a>

UpsertCompanyRequest

#### Extends <a href="#extends-10" id="extends-10"></a>

- [`UpsertCompanyRequest`](../../../api/management-sdk/globals.md#upsertcompanyrequest)

#### Properties <a href="#properties-67" id="properties-67"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-12"></a> `appId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="attributes-1"></a> `attributes?`

</td>
<td>

`null` \| \{\}

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="companyid-3"></a> `companyId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="envid-9"></a> `envId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="name-19"></a> `name?`

</td>
<td>

`string`

</td>
<td>

Company name. Omit it to preserve an existing name; new companies may be unnamed.

</td>
</tr>
</tbody>
</table>

***

### UpsertCompanyRequest <a href="#upsertcompanyrequest" id="upsertcompanyrequest"></a>

UpsertCompanyRequest

#### Extended by <a href="#extended-by-5" id="extended-by-5"></a>

- [`UpsertCompanyOperationRequest`](../../../api/management-sdk/globals.md#upsertcompanyoperationrequest)

#### Properties <a href="#properties-68" id="properties-68"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="attributes-2"></a> `attributes?`

</td>
<td>

`null` \| \{\}

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="name-20"></a> `name?`

</td>
<td>

`string`

</td>
<td>

Company name. Omit it to preserve an existing name; new companies may be unnamed.

</td>
</tr>
</tbody>
</table>

***

### UpsertUser200Response <a href="#upsertuser200response" id="upsertuser200response"></a>

UpsertUser200Response

#### Properties <a href="#properties-69" id="properties-69"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="attributes-3"></a> `attributes?`

</td>
<td>

`null` \| \{\}

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="id-12"></a> `id`

</td>
<td>

`string`

</td>
<td>

User ID within your application

</td>
</tr>
<tr>
<td>

<a id="name-21"></a> `name?`

</td>
<td>

`string`

</td>
<td>

User name. Omit it to preserve an existing name; new users may be unnamed.

</td>
</tr>
</tbody>
</table>

***

### UpsertUserOperationRequest <a href="#upsertuseroperationrequest" id="upsertuseroperationrequest"></a>

UpsertUserRequest

#### Extends <a href="#extends-11" id="extends-11"></a>

- [`UpsertUserRequest`](../../../api/management-sdk/globals.md#upsertuserrequest)

#### Properties <a href="#properties-70" id="properties-70"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="appid-13"></a> `appId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="attributes-4"></a> `attributes?`

</td>
<td>

`null` \| \{\}

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="envid-10"></a> `envId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="name-22"></a> `name?`

</td>
<td>

`string`

</td>
<td>

User name. Omit it to preserve an existing name; new users may be unnamed.

</td>
</tr>
<tr>
<td>

<a id="userid-3"></a> `userId`

</td>
<td>

`string`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

***

### UpsertUserRequest <a href="#upsertuserrequest" id="upsertuserrequest"></a>

UpsertUserRequest

#### Extended by <a href="#extended-by-6" id="extended-by-6"></a>

- [`UpsertUserOperationRequest`](../../../api/management-sdk/globals.md#upsertuseroperationrequest)

#### Properties <a href="#properties-71" id="properties-71"></a>

<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="attributes-5"></a> `attributes?`

</td>
<td>

`null` \| \{\}

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="name-23"></a> `name?`

</td>
<td>

`string`

</td>
<td>

User name. Omit it to preserve an existing name; new users may be unnamed.

</td>
</tr>
</tbody>
</table>

## Type Aliases <a href="#type-aliases" id="type-aliases"></a>

### AppScopedApi\<T\> <a href="#appscopedapit" id="appscopedapit"></a>

```ts
type AppScopedApi<T> = { [K in keyof T]: OmitAppIdParam<T[K]> };
```

#### Type Parameters <a href="#type-parameters-12" id="type-parameters-12"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`T`

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilter <a href="#effectiveflagfilter" id="effectiveflagfilter"></a>

```ts
type EffectiveFlagFilter =
  | {
  type: "constant";
 } & EffectiveFlagFilterConstant
  | {
  type: "context";
 } & EffectiveFlagFilterContext
  | {
  type: "group";
 } & EffectiveFlagFilterGroup
  | {
  type: "negation";
 } & EffectiveFlagFilterNegation
  | {
  type: "rolloutPercentage";
 } & EffectiveFlagFilterRolloutPercentage;
```

***

### EffectiveFlagFilterConstantTypeEnum <a href="#effectiveflagfilterconstanttypeenum" id="effectiveflagfilterconstanttypeenum"></a>

```ts
type EffectiveFlagFilterConstantTypeEnum = typeof EffectiveFlagFilterConstantTypeEnum[keyof typeof EffectiveFlagFilterConstantTypeEnum];
```

***

### EffectiveFlagFilterContextOperatorEnum <a href="#effectiveflagfiltercontextoperatorenum" id="effectiveflagfiltercontextoperatorenum"></a>

```ts
type EffectiveFlagFilterContextOperatorEnum = typeof EffectiveFlagFilterContextOperatorEnum[keyof typeof EffectiveFlagFilterContextOperatorEnum];
```

***

### EffectiveFlagFilterContextTypeEnum <a href="#effectiveflagfiltercontexttypeenum" id="effectiveflagfiltercontexttypeenum"></a>

```ts
type EffectiveFlagFilterContextTypeEnum = typeof EffectiveFlagFilterContextTypeEnum[keyof typeof EffectiveFlagFilterContextTypeEnum];
```

***

### EffectiveFlagFilterGroupOperatorEnum <a href="#effectiveflagfiltergroupoperatorenum" id="effectiveflagfiltergroupoperatorenum"></a>

```ts
type EffectiveFlagFilterGroupOperatorEnum = typeof EffectiveFlagFilterGroupOperatorEnum[keyof typeof EffectiveFlagFilterGroupOperatorEnum];
```

***

### EffectiveFlagFilterGroupTypeEnum <a href="#effectiveflagfiltergrouptypeenum" id="effectiveflagfiltergrouptypeenum"></a>

```ts
type EffectiveFlagFilterGroupTypeEnum = typeof EffectiveFlagFilterGroupTypeEnum[keyof typeof EffectiveFlagFilterGroupTypeEnum];
```

***

### EffectiveFlagFilterNegationTypeEnum <a href="#effectiveflagfilternegationtypeenum" id="effectiveflagfilternegationtypeenum"></a>

```ts
type EffectiveFlagFilterNegationTypeEnum = typeof EffectiveFlagFilterNegationTypeEnum[keyof typeof EffectiveFlagFilterNegationTypeEnum];
```

***

### EffectiveFlagFilterRolloutPercentageTypeEnum <a href="#effectiveflagfilterrolloutpercentagetypeenum" id="effectiveflagfilterrolloutpercentagetypeenum"></a>

```ts
type EffectiveFlagFilterRolloutPercentageTypeEnum = typeof EffectiveFlagFilterRolloutPercentageTypeEnum[keyof typeof EffectiveFlagFilterRolloutPercentageTypeEnum];
```

***

### EntityFlagUpdateSpecificTargetValueEnum <a href="#entityflagupdatespecifictargetvalueenum" id="entityflagupdatespecifictargetvalueenum"></a>

```ts
type EntityFlagUpdateSpecificTargetValueEnum = typeof EntityFlagUpdateSpecificTargetValueEnum[keyof typeof EntityFlagUpdateSpecificTargetValueEnum];
```

***

### EnvironmentHeaderSortByColumn <a href="#environmentheadersortbycolumn" id="environmentheadersortbycolumn"></a>

```ts
type EnvironmentHeaderSortByColumn = typeof EnvironmentHeaderSortByColumn[keyof typeof EnvironmentHeaderSortByColumn];
```

***

### ErrorResponseErrorCodeEnum <a href="#errorresponseerrorcodeenum" id="errorresponseerrorcodeenum"></a>

```ts
type ErrorResponseErrorCodeEnum = typeof ErrorResponseErrorCodeEnum[keyof typeof ErrorResponseErrorCodeEnum];
```

***

### FetchAPI <a href="#fetchapi" id="fetchapi"></a>

```ts
type FetchAPI = WindowOrWorkerGlobalScope["fetch"];
```

***

### FlagHeaderCollectionSortByEnum <a href="#flagheadercollectionsortbyenum" id="flagheadercollectionsortbyenum"></a>

```ts
type FlagHeaderCollectionSortByEnum = typeof FlagHeaderCollectionSortByEnum[keyof typeof FlagHeaderCollectionSortByEnum];
```

***

### FlagKeyFormat <a href="#flagkeyformat" id="flagkeyformat"></a>

```ts
type FlagKeyFormat = typeof FlagKeyFormat[keyof typeof FlagKeyFormat];
```

***

### FlagTargetingTargetingModeEnum <a href="#flagtargetingtargetingmodeenum" id="flagtargetingtargetingmodeenum"></a>

```ts
type FlagTargetingTargetingModeEnum = typeof FlagTargetingTargetingModeEnum[keyof typeof FlagTargetingTargetingModeEnum];
```

***

### FlagType <a href="#flagtype" id="flagtype"></a>

```ts
type FlagType = typeof FlagType[keyof typeof FlagType];
```

***

### FlagValue <a href="#flagvalue" id="flagvalue"></a>

```ts
type FlagValue = typeof FlagValue[keyof typeof FlagValue];
```

***

### HTTPBody <a href="#httpbody" id="httpbody"></a>

```ts
type HTTPBody =
  | Json
  | FormData
  | URLSearchParams;
```

***

### HTTPHeaders <a href="#httpheaders" id="httpheaders"></a>

```ts
type HTTPHeaders = {};
```

#### Index Signature <a href="#index-signature" id="index-signature"></a>

```ts
[key: string]: string
```

***

### HTTPMethod <a href="#httpmethod" id="httpmethod"></a>

```ts
type HTTPMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS" | "HEAD";
```

***

### HTTPQuery <a href="#httpquery" id="httpquery"></a>

```ts
type HTTPQuery = {};
```

#### Index Signature <a href="#index-signature-1" id="index-signature-1"></a>

```ts
[key: string]:
  | null
  | string
  | number
  | boolean
  | HTTPQuery
  | (null | string | number | boolean)[]
| Set<null | string | number | boolean>
```

***

### HTTPRequestInit <a href="#httprequestinit" id="httprequestinit"></a>

```ts
type HTTPRequestInit = {
  body: HTTPBody;
  credentials: RequestCredentials;
  headers: HTTPHeaders;
  method: HTTPMethod;
};
```

#### Type declaration <a href="#type-declaration" id="type-declaration"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="body-1"></a> `body`?

</td>
<td>

[`HTTPBody`](../../../api/management-sdk/globals.md#httpbody)

</td>
</tr>
<tr>
<td>

<a id="credentials-2"></a> `credentials`?

</td>
<td>

`RequestCredentials`

</td>
</tr>
<tr>
<td>

<a id="headers-3"></a> `headers`?

</td>
<td>

[`HTTPHeaders`](../../../api/management-sdk/globals.md#httpheaders)

</td>
</tr>
<tr>
<td>

<a id="method-1"></a> `method`

</td>
<td>

[`HTTPMethod`](../../../api/management-sdk/globals.md#httpmethod)

</td>
</tr>
</tbody>
</table>

***

### InitOverrideFunction() <a href="#initoverridefunction" id="initoverridefunction"></a>

```ts
type InitOverrideFunction = (requestContext: {
  context: RequestOpts;
  init: HTTPRequestInit;
}) => Promise<RequestInit>;
```

#### Parameters <a href="#parameters-133" id="parameters-133"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`requestContext`

</td>
<td>

\{ `context`: [`RequestOpts`](../../../api/management-sdk/globals.md#requestopts); `init`: [`HTTPRequestInit`](../../../api/management-sdk/globals.md#httprequestinit); \}

</td>
</tr>
<tr>
<td>

`requestContext.context`

</td>
<td>

[`RequestOpts`](../../../api/management-sdk/globals.md#requestopts)

</td>
</tr>
<tr>
<td>

`requestContext.init`

</td>
<td>

[`HTTPRequestInit`](../../../api/management-sdk/globals.md#httprequestinit)

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-148" id="returns-148"></a>

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`RequestInit`\>

***

### Json <a href="#json" id="json"></a>

```ts
type Json = any;
```

***

### ModelPropertyNaming <a href="#modelpropertynaming" id="modelpropertynaming"></a>

```ts
type ModelPropertyNaming = "camelCase" | "snake_case" | "PascalCase" | "original";
```

***

### OmitAppIdParam\<F\> <a href="#omitappidparamf" id="omitappidparamf"></a>

```ts
type OmitAppIdParam<F> = F extends (arg1: infer A, ...rest: infer R) => infer Ret ? [A] extends [{
  appId: string;
 }] ? (arg1: WithoutAppId<A>, ...rest: R) => Ret : F : F;
```

#### Type Parameters <a href="#type-parameters-13" id="type-parameters-13"></a>

<table>
<thead>
<tr>
<th>Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`F`

</td>
</tr>
</tbody>
</table>

***

### SegmentType <a href="#segmenttype" id="segmenttype"></a>

```ts
type SegmentType = typeof SegmentType[keyof typeof SegmentType];
```

***

### SortOrder <a href="#sortorder" id="sortorder"></a>

```ts
type SortOrder = typeof SortOrder[keyof typeof SortOrder];
```

***

### UpdateEntityFlagsBodyNotificationsEnum <a href="#updateentityflagsbodynotificationsenum" id="updateentityflagsbodynotificationsenum"></a>

```ts
type UpdateEntityFlagsBodyNotificationsEnum = typeof UpdateEntityFlagsBodyNotificationsEnum[keyof typeof UpdateEntityFlagsBodyNotificationsEnum];
```

***

### UpdateFlagOperationRequest <a href="#updateflagoperationrequest" id="updateflagoperationrequest"></a>

```ts
type UpdateFlagOperationRequest = UpdateFlagRequest &
  | {
  flagId: string;
  flagKey: never;
 }
  | {
  flagId: never;
  flagKey: string;
 } & {
  appId: string;
};
```

#### Type declaration <a href="#type-declaration-1" id="type-declaration-1"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`appId`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

***

### UpdateFlagRequestTargetingModeEnum <a href="#updateflagrequesttargetingmodeenum" id="updateflagrequesttargetingmodeenum"></a>

```ts
type UpdateFlagRequestTargetingModeEnum = typeof UpdateFlagRequestTargetingModeEnum[keyof typeof UpdateFlagRequestTargetingModeEnum];
```

## Variables <a href="#variables" id="variables"></a>

### BASE\_PATH <a href="#base_path" id="base_path"></a>

```ts
const BASE_PATH: string;
```

Reflag Management API
Feature flag Management API

The version of the OpenAPI document: 3.1.0

NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
https://openapi-generator.tech
Do not edit the class manually.

***

### COLLECTION\_FORMATS <a href="#collection_formats" id="collection_formats"></a>

```ts
const COLLECTION_FORMATS: {
  csv: string;
  pipes: string;
  ssv: string;
  tsv: string;
};
```

#### Type declaration <a href="#type-declaration-2" id="type-declaration-2"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="csv"></a> `csv`

</td>
<td>

`string`

</td>
<td>

","

</td>
</tr>
<tr>
<td>

<a id="pipes"></a> `pipes`

</td>
<td>

`string`

</td>
<td>

"\|"

</td>
</tr>
<tr>
<td>

<a id="ssv"></a> `ssv`

</td>
<td>

`string`

</td>
<td>

" "

</td>
</tr>
<tr>
<td>

<a id="tsv"></a> `tsv`

</td>
<td>

`string`

</td>
<td>

"\t"

</td>
</tr>
</tbody>
</table>

***

### DefaultConfig <a href="#defaultconfig" id="defaultconfig"></a>

```ts
const DefaultConfig: Configuration;
```

***

### EffectiveFlagFilterConstantTypeEnum <a href="#effectiveflagfilterconstanttypeenum-1" id="effectiveflagfilterconstanttypeenum-1"></a>

```ts
const EffectiveFlagFilterConstantTypeEnum: {
  Constant: "constant";
};
```

#### Type declaration <a href="#type-declaration-3" id="type-declaration-3"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="constant"></a> `Constant`

</td>
<td>

`"constant"`

</td>
<td>

'constant'

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterContextOperatorEnum <a href="#effectiveflagfiltercontextoperatorenum-1" id="effectiveflagfiltercontextoperatorenum-1"></a>

```ts
const EffectiveFlagFilterContextOperatorEnum: {
  After: "AFTER";
  AnyOf: "ANY_OF";
  Before: "BEFORE";
  Contains: "CONTAINS";
  DateAfter: "DATE_AFTER";
  DateBefore: "DATE_BEFORE";
  Gt: "GT";
  Is: "IS";
  IsFalse: "IS_FALSE";
  IsNot: "IS_NOT";
  IsTrue: "IS_TRUE";
  Lt: "LT";
  NotAnyOf: "NOT_ANY_OF";
  NotContains: "NOT_CONTAINS";
  NotSet: "NOT_SET";
  Set: "SET";
};
```

#### Type declaration <a href="#type-declaration-4" id="type-declaration-4"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="after"></a> `After`

</td>
<td>

`"AFTER"`

</td>
<td>

'AFTER'

</td>
</tr>
<tr>
<td>

<a id="anyof"></a> `AnyOf`

</td>
<td>

`"ANY_OF"`

</td>
<td>

'ANY\_OF'

</td>
</tr>
<tr>
<td>

<a id="before"></a> `Before`

</td>
<td>

`"BEFORE"`

</td>
<td>

'BEFORE'

</td>
</tr>
<tr>
<td>

<a id="contains"></a> `Contains`

</td>
<td>

`"CONTAINS"`

</td>
<td>

'CONTAINS'

</td>
</tr>
<tr>
<td>

<a id="dateafter"></a> `DateAfter`

</td>
<td>

`"DATE_AFTER"`

</td>
<td>

'DATE\_AFTER'

</td>
</tr>
<tr>
<td>

<a id="datebefore"></a> `DateBefore`

</td>
<td>

`"DATE_BEFORE"`

</td>
<td>

'DATE\_BEFORE'

</td>
</tr>
<tr>
<td>

<a id="gt"></a> `Gt`

</td>
<td>

`"GT"`

</td>
<td>

'GT'

</td>
</tr>
<tr>
<td>

<a id="is"></a> `Is`

</td>
<td>

`"IS"`

</td>
<td>

'IS'

</td>
</tr>
<tr>
<td>

<a id="isfalse"></a> `IsFalse`

</td>
<td>

`"IS_FALSE"`

</td>
<td>

'IS\_FALSE'

</td>
</tr>
<tr>
<td>

<a id="isnot"></a> `IsNot`

</td>
<td>

`"IS_NOT"`

</td>
<td>

'IS\_NOT'

</td>
</tr>
<tr>
<td>

<a id="istrue"></a> `IsTrue`

</td>
<td>

`"IS_TRUE"`

</td>
<td>

'IS\_TRUE'

</td>
</tr>
<tr>
<td>

<a id="lt"></a> `Lt`

</td>
<td>

`"LT"`

</td>
<td>

'LT'

</td>
</tr>
<tr>
<td>

<a id="notanyof"></a> `NotAnyOf`

</td>
<td>

`"NOT_ANY_OF"`

</td>
<td>

'NOT\_ANY\_OF'

</td>
</tr>
<tr>
<td>

<a id="notcontains"></a> `NotContains`

</td>
<td>

`"NOT_CONTAINS"`

</td>
<td>

'NOT\_CONTAINS'

</td>
</tr>
<tr>
<td>

<a id="notset"></a> `NotSet`

</td>
<td>

`"NOT_SET"`

</td>
<td>

'NOT\_SET'

</td>
</tr>
<tr>
<td>

<a id="set"></a> `Set`

</td>
<td>

`"SET"`

</td>
<td>

'SET'

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterContextTypeEnum <a href="#effectiveflagfiltercontexttypeenum-1" id="effectiveflagfiltercontexttypeenum-1"></a>

```ts
const EffectiveFlagFilterContextTypeEnum: {
  Context: "context";
};
```

#### Type declaration <a href="#type-declaration-5" id="type-declaration-5"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="context"></a> `Context`

</td>
<td>

`"context"`

</td>
<td>

'context'

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterGroupOperatorEnum <a href="#effectiveflagfiltergroupoperatorenum-1" id="effectiveflagfiltergroupoperatorenum-1"></a>

```ts
const EffectiveFlagFilterGroupOperatorEnum: {
  And: "and";
  Or: "or";
};
```

#### Type declaration <a href="#type-declaration-6" id="type-declaration-6"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="and"></a> `And`

</td>
<td>

`"and"`

</td>
<td>

'and'

</td>
</tr>
<tr>
<td>

<a id="or"></a> `Or`

</td>
<td>

`"or"`

</td>
<td>

'or'

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterGroupTypeEnum <a href="#effectiveflagfiltergrouptypeenum-1" id="effectiveflagfiltergrouptypeenum-1"></a>

```ts
const EffectiveFlagFilterGroupTypeEnum: {
  Group: "group";
};
```

#### Type declaration <a href="#type-declaration-7" id="type-declaration-7"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="group"></a> `Group`

</td>
<td>

`"group"`

</td>
<td>

'group'

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterNegationTypeEnum <a href="#effectiveflagfilternegationtypeenum-1" id="effectiveflagfilternegationtypeenum-1"></a>

```ts
const EffectiveFlagFilterNegationTypeEnum: {
  Negation: "negation";
};
```

#### Type declaration <a href="#type-declaration-8" id="type-declaration-8"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="negation"></a> `Negation`

</td>
<td>

`"negation"`

</td>
<td>

'negation'

</td>
</tr>
</tbody>
</table>

***

### EffectiveFlagFilterRolloutPercentageTypeEnum <a href="#effectiveflagfilterrolloutpercentagetypeenum-1" id="effectiveflagfilterrolloutpercentagetypeenum-1"></a>

```ts
const EffectiveFlagFilterRolloutPercentageTypeEnum: {
  RolloutPercentage: "rolloutPercentage";
};
```

#### Type declaration <a href="#type-declaration-9" id="type-declaration-9"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="rolloutpercentage"></a> `RolloutPercentage`

</td>
<td>

`"rolloutPercentage"`

</td>
<td>

'rolloutPercentage'

</td>
</tr>
</tbody>
</table>

***

### EntityFlagUpdateSpecificTargetValueEnum <a href="#entityflagupdatespecifictargetvalueenum-1" id="entityflagupdatespecifictargetvalueenum-1"></a>

```ts
const EntityFlagUpdateSpecificTargetValueEnum: {
  True: true;
};
```

#### Type declaration <a href="#type-declaration-10" id="type-declaration-10"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="true"></a> `True`

</td>
<td>

`true`

</td>
<td>

true

</td>
</tr>
</tbody>
</table>

***

### EnvironmentHeaderSortByColumn <a href="#environmentheadersortbycolumn-1" id="environmentheadersortbycolumn-1"></a>

```ts
const EnvironmentHeaderSortByColumn: {
  Name: "name";
  Order: "order";
};
```

The column to sort by

#### Type declaration <a href="#type-declaration-11" id="type-declaration-11"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="name-24"></a> `Name`

</td>
<td>

`"name"`

</td>
<td>

'name'

</td>
</tr>
<tr>
<td>

<a id="order-3"></a> `Order`

</td>
<td>

`"order"`

</td>
<td>

'order'

</td>
</tr>
</tbody>
</table>

***

### ErrorResponseErrorCodeEnum <a href="#errorresponseerrorcodeenum-1" id="errorresponseerrorcodeenum-1"></a>

```ts
const ErrorResponseErrorCodeEnum: {
  InvalidRequest: "invalid_request";
  NotAllowed: "not_allowed";
  NotAvailable: "not_available";
  NotFound: "not_found";
  NotPossible: "not_possible";
  Unauthenticated: "unauthenticated";
  Unauthorized: "unauthorized";
  UnknownError: "unknown_error";
};
```

#### Type declaration <a href="#type-declaration-12" id="type-declaration-12"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="invalidrequest"></a> `InvalidRequest`

</td>
<td>

`"invalid_request"`

</td>
<td>

'invalid\_request'

</td>
</tr>
<tr>
<td>

<a id="notallowed"></a> `NotAllowed`

</td>
<td>

`"not_allowed"`

</td>
<td>

'not\_allowed'

</td>
</tr>
<tr>
<td>

<a id="notavailable"></a> `NotAvailable`

</td>
<td>

`"not_available"`

</td>
<td>

'not\_available'

</td>
</tr>
<tr>
<td>

<a id="notfound"></a> `NotFound`

</td>
<td>

`"not_found"`

</td>
<td>

'not\_found'

</td>
</tr>
<tr>
<td>

<a id="notpossible"></a> `NotPossible`

</td>
<td>

`"not_possible"`

</td>
<td>

'not\_possible'

</td>
</tr>
<tr>
<td>

<a id="unauthenticated"></a> `Unauthenticated`

</td>
<td>

`"unauthenticated"`

</td>
<td>

'unauthenticated'

</td>
</tr>
<tr>
<td>

<a id="unauthorized"></a> `Unauthorized`

</td>
<td>

`"unauthorized"`

</td>
<td>

'unauthorized'

</td>
</tr>
<tr>
<td>

<a id="unknownerror"></a> `UnknownError`

</td>
<td>

`"unknown_error"`

</td>
<td>

'unknown\_error'

</td>
</tr>
</tbody>
</table>

***

### FlagHeaderCollectionSortByEnum <a href="#flagheadercollectionsortbyenum-1" id="flagheadercollectionsortbyenum-1"></a>

```ts
const FlagHeaderCollectionSortByEnum: {
  ArchivingChecks: "archivingChecks";
  AutoFeedbackSurveysEnabled: "autoFeedbackSurveysEnabled";
  CreatedAt: "createdAt";
  EnvironmentStatus: "environmentStatus";
  Key: "key";
  LastCheck: "lastCheck";
  LastTrack: "lastTrack";
  Name: "name";
  Owner: "owner";
  RolledOutToEveryoneAt: "rolledOutToEveryoneAt";
  Stage: "stage";
  Stale: "stale";
};
```

#### Type declaration <a href="#type-declaration-13" id="type-declaration-13"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="archivingchecks"></a> `ArchivingChecks`

</td>
<td>

`"archivingChecks"`

</td>
<td>

'archivingChecks'

</td>
</tr>
<tr>
<td>

<a id="autofeedbacksurveysenabled"></a> `AutoFeedbackSurveysEnabled`

</td>
<td>

`"autoFeedbackSurveysEnabled"`

</td>
<td>

'autoFeedbackSurveysEnabled'

</td>
</tr>
<tr>
<td>

<a id="createdat-3"></a> `CreatedAt`

</td>
<td>

`"createdAt"`

</td>
<td>

'createdAt'

</td>
</tr>
<tr>
<td>

<a id="environmentstatus"></a> `EnvironmentStatus`

</td>
<td>

`"environmentStatus"`

</td>
<td>

'environmentStatus'

</td>
</tr>
<tr>
<td>

<a id="key-6"></a> `Key`

</td>
<td>

`"key"`

</td>
<td>

'key'

</td>
</tr>
<tr>
<td>

<a id="lastcheck"></a> `LastCheck`

</td>
<td>

`"lastCheck"`

</td>
<td>

'lastCheck'

</td>
</tr>
<tr>
<td>

<a id="lasttrack"></a> `LastTrack`

</td>
<td>

`"lastTrack"`

</td>
<td>

'lastTrack'

</td>
</tr>
<tr>
<td>

<a id="name-25"></a> `Name`

</td>
<td>

`"name"`

</td>
<td>

'name'

</td>
</tr>
<tr>
<td>

<a id="owner-2"></a> `Owner`

</td>
<td>

`"owner"`

</td>
<td>

'owner'

</td>
</tr>
<tr>
<td>

<a id="rolledouttoeveryoneat-2"></a> `RolledOutToEveryoneAt`

</td>
<td>

`"rolledOutToEveryoneAt"`

</td>
<td>

'rolledOutToEveryoneAt'

</td>
</tr>
<tr>
<td>

<a id="stage-2"></a> `Stage`

</td>
<td>

`"stage"`

</td>
<td>

'stage'

</td>
</tr>
<tr>
<td>

<a id="stale-2"></a> `Stale`

</td>
<td>

`"stale"`

</td>
<td>

'stale'

</td>
</tr>
</tbody>
</table>

***

### FlagKeyFormat <a href="#flagkeyformat-1" id="flagkeyformat-1"></a>

```ts
const FlagKeyFormat: {
  CamelCase: "camelCase";
  Custom: "custom";
  KebabCaseLower: "kebabCaseLower";
  KebabCaseUpper: "kebabCaseUpper";
  PascalCase: "pascalCase";
  SnakeCaseLower: "snakeCaseLower";
  SnakeCaseUpper: "snakeCaseUpper";
};
```

The enforced key format when creating flags

#### Type declaration <a href="#type-declaration-14" id="type-declaration-14"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="camelcase"></a> `CamelCase`

</td>
<td>

`"camelCase"`

</td>
<td>

'camelCase'

</td>
</tr>
<tr>
<td>

<a id="custom"></a> `Custom`

</td>
<td>

`"custom"`

</td>
<td>

'custom'

</td>
</tr>
<tr>
<td>

<a id="kebabcaselower"></a> `KebabCaseLower`

</td>
<td>

`"kebabCaseLower"`

</td>
<td>

'kebabCaseLower'

</td>
</tr>
<tr>
<td>

<a id="kebabcaseupper"></a> `KebabCaseUpper`

</td>
<td>

`"kebabCaseUpper"`

</td>
<td>

'kebabCaseUpper'

</td>
</tr>
<tr>
<td>

<a id="pascalcase"></a> `PascalCase`

</td>
<td>

`"pascalCase"`

</td>
<td>

'pascalCase'

</td>
</tr>
<tr>
<td>

<a id="snakecaselower"></a> `SnakeCaseLower`

</td>
<td>

`"snakeCaseLower"`

</td>
<td>

'snakeCaseLower'

</td>
</tr>
<tr>
<td>

<a id="snakecaseupper"></a> `SnakeCaseUpper`

</td>
<td>

`"snakeCaseUpper"`

</td>
<td>

'snakeCaseUpper'

</td>
</tr>
</tbody>
</table>

***

### FlagTargetingTargetingModeEnum <a href="#flagtargetingtargetingmodeenum-1" id="flagtargetingtargetingmodeenum-1"></a>

```ts
const FlagTargetingTargetingModeEnum: {
  Everyone: "everyone";
  None: "none";
  Some: "some";
};
```

#### Type declaration <a href="#type-declaration-15" id="type-declaration-15"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="everyone"></a> `Everyone`

</td>
<td>

`"everyone"`

</td>
<td>

'everyone'

</td>
</tr>
<tr>
<td>

<a id="none"></a> `None`

</td>
<td>

`"none"`

</td>
<td>

'none'

</td>
</tr>
<tr>
<td>

<a id="some"></a> `Some`

</td>
<td>

`"some"`

</td>
<td>

'some'

</td>
</tr>
</tbody>
</table>

***

### FlagType <a href="#flagtype-1" id="flagtype-1"></a>

```ts
const FlagType: {
  Boolean: "boolean";
  Multivariate: "multivariate";
};
```

The flag type: boolean (release) or multivariate

#### Type declaration <a href="#type-declaration-16" id="type-declaration-16"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="boolean"></a> `Boolean`

</td>
<td>

`"boolean"`

</td>
<td>

'boolean'

</td>
</tr>
<tr>
<td>

<a id="multivariate"></a> `Multivariate`

</td>
<td>

`"multivariate"`

</td>
<td>

'multivariate'

</td>
</tr>
</tbody>
</table>

***

### FlagValue <a href="#flagvalue-1" id="flagvalue-1"></a>

```ts
const FlagValue: {
  True: "true";
};
```

The saved explicit value for the audience; does not imply that targeting is active.

#### Type declaration <a href="#type-declaration-17" id="type-declaration-17"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="true-1"></a> `True`

</td>
<td>

`"true"`

</td>
<td>

'true'

</td>
</tr>
</tbody>
</table>

***

### SegmentType <a href="#segmenttype-1" id="segmenttype-1"></a>

```ts
const SegmentType: {
  All: "all";
  Custom: "custom";
};
```

Segment type

#### Type declaration <a href="#type-declaration-18" id="type-declaration-18"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="all"></a> `All`

</td>
<td>

`"all"`

</td>
<td>

'all'

</td>
</tr>
<tr>
<td>

<a id="custom-1"></a> `Custom`

</td>
<td>

`"custom"`

</td>
<td>

'custom'

</td>
</tr>
</tbody>
</table>

***

### SortOrder <a href="#sortorder-1" id="sortorder-1"></a>

```ts
const SortOrder: {
  Asc: "asc";
  Desc: "desc";
};
```

Sort order applied to the sorting column

#### Type declaration <a href="#type-declaration-19" id="type-declaration-19"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="asc"></a> `Asc`

</td>
<td>

`"asc"`

</td>
<td>

'asc'

</td>
</tr>
<tr>
<td>

<a id="desc"></a> `Desc`

</td>
<td>

`"desc"`

</td>
<td>

'desc'

</td>
</tr>
</tbody>
</table>

***

### UpdateEntityFlagsBodyNotificationsEnum <a href="#updateentityflagsbodynotificationsenum-1" id="updateentityflagsbodynotificationsenum-1"></a>

```ts
const UpdateEntityFlagsBodyNotificationsEnum: {
  LinearComment: "linearComment";
  Slack: "slack";
};
```

#### Type declaration <a href="#type-declaration-20" id="type-declaration-20"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="linearcomment"></a> `LinearComment`

</td>
<td>

`"linearComment"`

</td>
<td>

'linearComment'

</td>
</tr>
<tr>
<td>

<a id="slack"></a> `Slack`

</td>
<td>

`"slack"`

</td>
<td>

'slack'

</td>
</tr>
</tbody>
</table>

***

### UpdateFlagRequestTargetingModeEnum <a href="#updateflagrequesttargetingmodeenum-1" id="updateflagrequesttargetingmodeenum-1"></a>

```ts
const UpdateFlagRequestTargetingModeEnum: {
  Everyone: "everyone";
  None: "none";
};
```

#### Type declaration <a href="#type-declaration-21" id="type-declaration-21"></a>

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="everyone-1"></a> `Everyone`

</td>
<td>

`"everyone"`

</td>
<td>

'everyone'

</td>
</tr>
<tr>
<td>

<a id="none-1"></a> `None`

</td>
<td>

`"none"`

</td>
<td>

'none'

</td>
</tr>
</tbody>
</table>

## Functions <a href="#functions" id="functions"></a>

### AppFromJSON() <a href="#appfromjson" id="appfromjson"></a>

```ts
function AppFromJSON(json: any): App
```

#### Parameters <a href="#parameters-134" id="parameters-134"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-149" id="returns-149"></a>

[`App`](../../../api/management-sdk/globals.md#app)

***

### AppFromJSONTyped() <a href="#appfromjsontyped" id="appfromjsontyped"></a>

```ts
function AppFromJSONTyped(json: any, ignoreDiscriminator: boolean): App
```

#### Parameters <a href="#parameters-135" id="parameters-135"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-150" id="returns-150"></a>

[`App`](../../../api/management-sdk/globals.md#app)

***

### AppHeaderCollectionFromJSON() <a href="#appheadercollectionfromjson" id="appheadercollectionfromjson"></a>

```ts
function AppHeaderCollectionFromJSON(json: any): AppHeaderCollection
```

#### Parameters <a href="#parameters-136" id="parameters-136"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-151" id="returns-151"></a>

[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)

***

### AppHeaderCollectionFromJSONTyped() <a href="#appheadercollectionfromjsontyped" id="appheadercollectionfromjsontyped"></a>

```ts
function AppHeaderCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): AppHeaderCollection
```

#### Parameters <a href="#parameters-137" id="parameters-137"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-152" id="returns-152"></a>

[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)

***

### AppHeaderCollectionToJSON() <a href="#appheadercollectiontojson" id="appheadercollectiontojson"></a>

```ts
function AppHeaderCollectionToJSON(json: any): AppHeaderCollection
```

#### Parameters <a href="#parameters-138" id="parameters-138"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-153" id="returns-153"></a>

[`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)

***

### AppHeaderCollectionToJSONTyped() <a href="#appheadercollectiontojsontyped" id="appheadercollectiontojsontyped"></a>

```ts
function AppHeaderCollectionToJSONTyped(value?: null | AppHeaderCollection, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-139" id="parameters-139"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`AppHeaderCollection`](../../../api/management-sdk/globals.md#appheadercollection)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-154" id="returns-154"></a>

`any`

***

### AppHeaderFromJSON() <a href="#appheaderfromjson" id="appheaderfromjson"></a>

```ts
function AppHeaderFromJSON(json: any): AppHeader
```

#### Parameters <a href="#parameters-140" id="parameters-140"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-155" id="returns-155"></a>

[`AppHeader`](../../../api/management-sdk/globals.md#appheader)

***

### AppHeaderFromJSONTyped() <a href="#appheaderfromjsontyped" id="appheaderfromjsontyped"></a>

```ts
function AppHeaderFromJSONTyped(json: any, ignoreDiscriminator: boolean): AppHeader
```

#### Parameters <a href="#parameters-141" id="parameters-141"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-156" id="returns-156"></a>

[`AppHeader`](../../../api/management-sdk/globals.md#appheader)

***

### AppHeaderToJSON() <a href="#appheadertojson" id="appheadertojson"></a>

```ts
function AppHeaderToJSON(json: any): AppHeader
```

#### Parameters <a href="#parameters-142" id="parameters-142"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-157" id="returns-157"></a>

[`AppHeader`](../../../api/management-sdk/globals.md#appheader)

***

### AppHeaderToJSONTyped() <a href="#appheadertojsontyped" id="appheadertojsontyped"></a>

```ts
function AppHeaderToJSONTyped(value?: null | AppHeader, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-143" id="parameters-143"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`AppHeader`](../../../api/management-sdk/globals.md#appheader)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-158" id="returns-158"></a>

`any`

***

### AppToJSON() <a href="#apptojson" id="apptojson"></a>

```ts
function AppToJSON(json: any): App
```

#### Parameters <a href="#parameters-144" id="parameters-144"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-159" id="returns-159"></a>

[`App`](../../../api/management-sdk/globals.md#app)

***

### AppToJSONTyped() <a href="#apptojsontyped" id="apptojsontyped"></a>

```ts
function AppToJSONTyped(value?: null | App, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-145" id="parameters-145"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`App`](../../../api/management-sdk/globals.md#app)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-160" id="returns-160"></a>

`any`

***

### canConsumeForm() <a href="#canconsumeform" id="canconsumeform"></a>

```ts
function canConsumeForm(consumes: Consume[]): boolean
```

#### Parameters <a href="#parameters-146" id="parameters-146"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`consumes`

</td>
<td>

[`Consume`](../../../api/management-sdk/globals.md#consume)[]

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-161" id="returns-161"></a>

`boolean`

***

### createAppClient() <a href="#createappclient" id="createappclient"></a>

```ts
function createAppClient(appId: string, config?: ConfigurationParameters): AppScopedApi<Api>
```

#### Parameters <a href="#parameters-147" id="parameters-147"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`appId`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`config`?

</td>
<td>

[`ConfigurationParameters`](../../../api/management-sdk/globals.md#configurationparameters)

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-162" id="returns-162"></a>

[`AppScopedApi`](../../../api/management-sdk/globals.md#appscopedapit)\<[`Api`](../../../api/management-sdk/globals.md#api)\>

***

### CreateFlag200ResponseFlagFromJSON() <a href="#createflag200responseflagfromjson" id="createflag200responseflagfromjson"></a>

```ts
function CreateFlag200ResponseFlagFromJSON(json: any): CreateFlag200ResponseFlag
```

#### Parameters <a href="#parameters-148" id="parameters-148"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-163" id="returns-163"></a>

[`CreateFlag200ResponseFlag`](../../../api/management-sdk/globals.md#createflag200responseflag)

***

### CreateFlag200ResponseFlagFromJSONTyped() <a href="#createflag200responseflagfromjsontyped" id="createflag200responseflagfromjsontyped"></a>

```ts
function CreateFlag200ResponseFlagFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFlag200ResponseFlag
```

#### Parameters <a href="#parameters-149" id="parameters-149"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-164" id="returns-164"></a>

[`CreateFlag200ResponseFlag`](../../../api/management-sdk/globals.md#createflag200responseflag)

***

### CreateFlag200ResponseFlagToJSON() <a href="#createflag200responseflagtojson" id="createflag200responseflagtojson"></a>

```ts
function CreateFlag200ResponseFlagToJSON(json: any): CreateFlag200ResponseFlag
```

#### Parameters <a href="#parameters-150" id="parameters-150"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-165" id="returns-165"></a>

[`CreateFlag200ResponseFlag`](../../../api/management-sdk/globals.md#createflag200responseflag)

***

### CreateFlag200ResponseFlagToJSONTyped() <a href="#createflag200responseflagtojsontyped" id="createflag200responseflagtojsontyped"></a>

```ts
function CreateFlag200ResponseFlagToJSONTyped(value?:
  | null
  | CreateFlag200ResponseFlag, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-151" id="parameters-151"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`CreateFlag200ResponseFlag`](../../../api/management-sdk/globals.md#createflag200responseflag)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-166" id="returns-166"></a>

`any`

***

### CreateFlag200ResponseFromJSON() <a href="#createflag200responsefromjson" id="createflag200responsefromjson"></a>

```ts
function CreateFlag200ResponseFromJSON(json: any): CreateFlag200Response
```

#### Parameters <a href="#parameters-152" id="parameters-152"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-167" id="returns-167"></a>

[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)

***

### CreateFlag200ResponseFromJSONTyped() <a href="#createflag200responsefromjsontyped" id="createflag200responsefromjsontyped"></a>

```ts
function CreateFlag200ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFlag200Response
```

#### Parameters <a href="#parameters-153" id="parameters-153"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-168" id="returns-168"></a>

[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)

***

### CreateFlag200ResponseToJSON() <a href="#createflag200responsetojson" id="createflag200responsetojson"></a>

```ts
function CreateFlag200ResponseToJSON(json: any): CreateFlag200Response
```

#### Parameters <a href="#parameters-154" id="parameters-154"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-169" id="returns-169"></a>

[`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)

***

### CreateFlag200ResponseToJSONTyped() <a href="#createflag200responsetojsontyped" id="createflag200responsetojsontyped"></a>

```ts
function CreateFlag200ResponseToJSONTyped(value?: null | CreateFlag200Response, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-155" id="parameters-155"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`CreateFlag200Response`](../../../api/management-sdk/globals.md#createflag200response)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-170" id="returns-170"></a>

`any`

***

### CreateFlagRequestFromJSON() <a href="#createflagrequestfromjson" id="createflagrequestfromjson"></a>

```ts
function CreateFlagRequestFromJSON(json: any): CreateFlagRequest
```

#### Parameters <a href="#parameters-156" id="parameters-156"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-171" id="returns-171"></a>

[`CreateFlagRequest`](../../../api/management-sdk/globals.md#createflagrequest)

***

### CreateFlagRequestFromJSONTyped() <a href="#createflagrequestfromjsontyped" id="createflagrequestfromjsontyped"></a>

```ts
function CreateFlagRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFlagRequest
```

#### Parameters <a href="#parameters-157" id="parameters-157"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-172" id="returns-172"></a>

[`CreateFlagRequest`](../../../api/management-sdk/globals.md#createflagrequest)

***

### CreateFlagRequestToJSON() <a href="#createflagrequesttojson" id="createflagrequesttojson"></a>

```ts
function CreateFlagRequestToJSON(json: any): CreateFlagRequest
```

#### Parameters <a href="#parameters-158" id="parameters-158"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-173" id="returns-173"></a>

[`CreateFlagRequest`](../../../api/management-sdk/globals.md#createflagrequest)

***

### CreateFlagRequestToJSONTyped() <a href="#createflagrequesttojsontyped" id="createflagrequesttojsontyped"></a>

```ts
function CreateFlagRequestToJSONTyped(value?: null | CreateFlagRequest, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-159" id="parameters-159"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`CreateFlagRequest`](../../../api/management-sdk/globals.md#createflagrequest)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-174" id="returns-174"></a>

`any`

***

### DeleteCompanyRequestFromJSON() <a href="#deletecompanyrequestfromjson" id="deletecompanyrequestfromjson"></a>

```ts
function DeleteCompanyRequestFromJSON(json: any): DeleteCompanyRequest
```

#### Parameters <a href="#parameters-160" id="parameters-160"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-175" id="returns-175"></a>

[`DeleteCompanyRequest`](../../../api/management-sdk/globals.md#deletecompanyrequest)

***

### DeleteCompanyRequestFromJSONTyped() <a href="#deletecompanyrequestfromjsontyped" id="deletecompanyrequestfromjsontyped"></a>

```ts
function DeleteCompanyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCompanyRequest
```

#### Parameters <a href="#parameters-161" id="parameters-161"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-176" id="returns-176"></a>

[`DeleteCompanyRequest`](../../../api/management-sdk/globals.md#deletecompanyrequest)

***

### DeleteCompanyRequestToJSON() <a href="#deletecompanyrequesttojson" id="deletecompanyrequesttojson"></a>

```ts
function DeleteCompanyRequestToJSON(json: any): DeleteCompanyRequest
```

#### Parameters <a href="#parameters-162" id="parameters-162"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-177" id="returns-177"></a>

[`DeleteCompanyRequest`](../../../api/management-sdk/globals.md#deletecompanyrequest)

***

### DeleteCompanyRequestToJSONTyped() <a href="#deletecompanyrequesttojsontyped" id="deletecompanyrequesttojsontyped"></a>

```ts
function DeleteCompanyRequestToJSONTyped(value?: null | DeleteCompanyRequest, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-163" id="parameters-163"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`DeleteCompanyRequest`](../../../api/management-sdk/globals.md#deletecompanyrequest)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-178" id="returns-178"></a>

`any`

***

### EffectiveFlagFilterConstantFromJSON() <a href="#effectiveflagfilterconstantfromjson" id="effectiveflagfilterconstantfromjson"></a>

```ts
function EffectiveFlagFilterConstantFromJSON(json: any): EffectiveFlagFilterConstant
```

#### Parameters <a href="#parameters-164" id="parameters-164"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-179" id="returns-179"></a>

[`EffectiveFlagFilterConstant`](../../../api/management-sdk/globals.md#effectiveflagfilterconstant)

***

### EffectiveFlagFilterConstantFromJSONTyped() <a href="#effectiveflagfilterconstantfromjsontyped" id="effectiveflagfilterconstantfromjsontyped"></a>

```ts
function EffectiveFlagFilterConstantFromJSONTyped(json: any, ignoreDiscriminator: boolean): EffectiveFlagFilterConstant
```

#### Parameters <a href="#parameters-165" id="parameters-165"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-180" id="returns-180"></a>

[`EffectiveFlagFilterConstant`](../../../api/management-sdk/globals.md#effectiveflagfilterconstant)

***

### EffectiveFlagFilterConstantToJSON() <a href="#effectiveflagfilterconstanttojson" id="effectiveflagfilterconstanttojson"></a>

```ts
function EffectiveFlagFilterConstantToJSON(json: any): EffectiveFlagFilterConstant
```

#### Parameters <a href="#parameters-166" id="parameters-166"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-181" id="returns-181"></a>

[`EffectiveFlagFilterConstant`](../../../api/management-sdk/globals.md#effectiveflagfilterconstant)

***

### EffectiveFlagFilterConstantToJSONTyped() <a href="#effectiveflagfilterconstanttojsontyped" id="effectiveflagfilterconstanttojsontyped"></a>

```ts
function EffectiveFlagFilterConstantToJSONTyped(value?:
  | null
  | EffectiveFlagFilterConstant, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-167" id="parameters-167"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`EffectiveFlagFilterConstant`](../../../api/management-sdk/globals.md#effectiveflagfilterconstant)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-182" id="returns-182"></a>

`any`

***

### EffectiveFlagFilterContextFromJSON() <a href="#effectiveflagfiltercontextfromjson" id="effectiveflagfiltercontextfromjson"></a>

```ts
function EffectiveFlagFilterContextFromJSON(json: any): EffectiveFlagFilterContext
```

#### Parameters <a href="#parameters-168" id="parameters-168"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-183" id="returns-183"></a>

[`EffectiveFlagFilterContext`](../../../api/management-sdk/globals.md#effectiveflagfiltercontext)

***

### EffectiveFlagFilterContextFromJSONTyped() <a href="#effectiveflagfiltercontextfromjsontyped" id="effectiveflagfiltercontextfromjsontyped"></a>

```ts
function EffectiveFlagFilterContextFromJSONTyped(json: any, ignoreDiscriminator: boolean): EffectiveFlagFilterContext
```

#### Parameters <a href="#parameters-169" id="parameters-169"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-184" id="returns-184"></a>

[`EffectiveFlagFilterContext`](../../../api/management-sdk/globals.md#effectiveflagfiltercontext)

***

### EffectiveFlagFilterContextToJSON() <a href="#effectiveflagfiltercontexttojson" id="effectiveflagfiltercontexttojson"></a>

```ts
function EffectiveFlagFilterContextToJSON(json: any): EffectiveFlagFilterContext
```

#### Parameters <a href="#parameters-170" id="parameters-170"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-185" id="returns-185"></a>

[`EffectiveFlagFilterContext`](../../../api/management-sdk/globals.md#effectiveflagfiltercontext)

***

### EffectiveFlagFilterContextToJSONTyped() <a href="#effectiveflagfiltercontexttojsontyped" id="effectiveflagfiltercontexttojsontyped"></a>

```ts
function EffectiveFlagFilterContextToJSONTyped(value?:
  | null
  | EffectiveFlagFilterContext, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-171" id="parameters-171"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`EffectiveFlagFilterContext`](../../../api/management-sdk/globals.md#effectiveflagfiltercontext)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-186" id="returns-186"></a>

`any`

***

### EffectiveFlagFilterFromJSON() <a href="#effectiveflagfilterfromjson" id="effectiveflagfilterfromjson"></a>

```ts
function EffectiveFlagFilterFromJSON(json: any): EffectiveFlagFilter
```

#### Parameters <a href="#parameters-172" id="parameters-172"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-187" id="returns-187"></a>

[`EffectiveFlagFilter`](../../../api/management-sdk/globals.md#effectiveflagfilter)

***

### EffectiveFlagFilterFromJSONTyped() <a href="#effectiveflagfilterfromjsontyped" id="effectiveflagfilterfromjsontyped"></a>

```ts
function EffectiveFlagFilterFromJSONTyped(json: any, ignoreDiscriminator: boolean): EffectiveFlagFilter
```

#### Parameters <a href="#parameters-173" id="parameters-173"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-188" id="returns-188"></a>

[`EffectiveFlagFilter`](../../../api/management-sdk/globals.md#effectiveflagfilter)

***

### EffectiveFlagFilterGroupFromJSON() <a href="#effectiveflagfiltergroupfromjson" id="effectiveflagfiltergroupfromjson"></a>

```ts
function EffectiveFlagFilterGroupFromJSON(json: any): EffectiveFlagFilterGroup
```

#### Parameters <a href="#parameters-174" id="parameters-174"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-189" id="returns-189"></a>

[`EffectiveFlagFilterGroup`](../../../api/management-sdk/globals.md#effectiveflagfiltergroup)

***

### EffectiveFlagFilterGroupFromJSONTyped() <a href="#effectiveflagfiltergroupfromjsontyped" id="effectiveflagfiltergroupfromjsontyped"></a>

```ts
function EffectiveFlagFilterGroupFromJSONTyped(json: any, ignoreDiscriminator: boolean): EffectiveFlagFilterGroup
```

#### Parameters <a href="#parameters-175" id="parameters-175"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-190" id="returns-190"></a>

[`EffectiveFlagFilterGroup`](../../../api/management-sdk/globals.md#effectiveflagfiltergroup)

***

### EffectiveFlagFilterGroupToJSON() <a href="#effectiveflagfiltergrouptojson" id="effectiveflagfiltergrouptojson"></a>

```ts
function EffectiveFlagFilterGroupToJSON(json: any): EffectiveFlagFilterGroup
```

#### Parameters <a href="#parameters-176" id="parameters-176"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-191" id="returns-191"></a>

[`EffectiveFlagFilterGroup`](../../../api/management-sdk/globals.md#effectiveflagfiltergroup)

***

### EffectiveFlagFilterGroupToJSONTyped() <a href="#effectiveflagfiltergrouptojsontyped" id="effectiveflagfiltergrouptojsontyped"></a>

```ts
function EffectiveFlagFilterGroupToJSONTyped(value?:
  | null
  | EffectiveFlagFilterGroup, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-177" id="parameters-177"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`EffectiveFlagFilterGroup`](../../../api/management-sdk/globals.md#effectiveflagfiltergroup)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-192" id="returns-192"></a>

`any`

***

### EffectiveFlagFilterNegationFromJSON() <a href="#effectiveflagfilternegationfromjson" id="effectiveflagfilternegationfromjson"></a>

```ts
function EffectiveFlagFilterNegationFromJSON(json: any): EffectiveFlagFilterNegation
```

#### Parameters <a href="#parameters-178" id="parameters-178"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-193" id="returns-193"></a>

[`EffectiveFlagFilterNegation`](../../../api/management-sdk/globals.md#effectiveflagfilternegation)

***

### EffectiveFlagFilterNegationFromJSONTyped() <a href="#effectiveflagfilternegationfromjsontyped" id="effectiveflagfilternegationfromjsontyped"></a>

```ts
function EffectiveFlagFilterNegationFromJSONTyped(json: any, ignoreDiscriminator: boolean): EffectiveFlagFilterNegation
```

#### Parameters <a href="#parameters-179" id="parameters-179"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-194" id="returns-194"></a>

[`EffectiveFlagFilterNegation`](../../../api/management-sdk/globals.md#effectiveflagfilternegation)

***

### EffectiveFlagFilterNegationToJSON() <a href="#effectiveflagfilternegationtojson" id="effectiveflagfilternegationtojson"></a>

```ts
function EffectiveFlagFilterNegationToJSON(json: any): EffectiveFlagFilterNegation
```

#### Parameters <a href="#parameters-180" id="parameters-180"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-195" id="returns-195"></a>

[`EffectiveFlagFilterNegation`](../../../api/management-sdk/globals.md#effectiveflagfilternegation)

***

### EffectiveFlagFilterNegationToJSONTyped() <a href="#effectiveflagfilternegationtojsontyped" id="effectiveflagfilternegationtojsontyped"></a>

```ts
function EffectiveFlagFilterNegationToJSONTyped(value?:
  | null
  | EffectiveFlagFilterNegation, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-181" id="parameters-181"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`EffectiveFlagFilterNegation`](../../../api/management-sdk/globals.md#effectiveflagfilternegation)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-196" id="returns-196"></a>

`any`

***

### EffectiveFlagFilterRolloutPercentageFromJSON() <a href="#effectiveflagfilterrolloutpercentagefromjson" id="effectiveflagfilterrolloutpercentagefromjson"></a>

```ts
function EffectiveFlagFilterRolloutPercentageFromJSON(json: any): EffectiveFlagFilterRolloutPercentage
```

#### Parameters <a href="#parameters-182" id="parameters-182"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-197" id="returns-197"></a>

[`EffectiveFlagFilterRolloutPercentage`](../../../api/management-sdk/globals.md#effectiveflagfilterrolloutpercentage)

***

### EffectiveFlagFilterRolloutPercentageFromJSONTyped() <a href="#effectiveflagfilterrolloutpercentagefromjsontyped" id="effectiveflagfilterrolloutpercentagefromjsontyped"></a>

```ts
function EffectiveFlagFilterRolloutPercentageFromJSONTyped(json: any, ignoreDiscriminator: boolean): EffectiveFlagFilterRolloutPercentage
```

#### Parameters <a href="#parameters-183" id="parameters-183"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-198" id="returns-198"></a>

[`EffectiveFlagFilterRolloutPercentage`](../../../api/management-sdk/globals.md#effectiveflagfilterrolloutpercentage)

***

### EffectiveFlagFilterRolloutPercentageToJSON() <a href="#effectiveflagfilterrolloutpercentagetojson" id="effectiveflagfilterrolloutpercentagetojson"></a>

```ts
function EffectiveFlagFilterRolloutPercentageToJSON(json: any): EffectiveFlagFilterRolloutPercentage
```

#### Parameters <a href="#parameters-184" id="parameters-184"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-199" id="returns-199"></a>

[`EffectiveFlagFilterRolloutPercentage`](../../../api/management-sdk/globals.md#effectiveflagfilterrolloutpercentage)

***

### EffectiveFlagFilterRolloutPercentageToJSONTyped() <a href="#effectiveflagfilterrolloutpercentagetojsontyped" id="effectiveflagfilterrolloutpercentagetojsontyped"></a>

```ts
function EffectiveFlagFilterRolloutPercentageToJSONTyped(value?:
  | null
  | EffectiveFlagFilterRolloutPercentage, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-185" id="parameters-185"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`EffectiveFlagFilterRolloutPercentage`](../../../api/management-sdk/globals.md#effectiveflagfilterrolloutpercentage)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-200" id="returns-200"></a>

`any`

***

### EffectiveFlagFilterToJSON() <a href="#effectiveflagfiltertojson" id="effectiveflagfiltertojson"></a>

```ts
function EffectiveFlagFilterToJSON(json: any): any
```

#### Parameters <a href="#parameters-186" id="parameters-186"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-201" id="returns-201"></a>

`any`

***

### EffectiveFlagFilterToJSONTyped() <a href="#effectiveflagfiltertojsontyped" id="effectiveflagfiltertojsontyped"></a>

```ts
function EffectiveFlagFilterToJSONTyped(value?: null | EffectiveFlagFilter, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-187" id="parameters-187"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`EffectiveFlagFilter`](../../../api/management-sdk/globals.md#effectiveflagfilter)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-202" id="returns-202"></a>

`any`

***

### EffectiveFlagRuleFromJSON() <a href="#effectiveflagrulefromjson" id="effectiveflagrulefromjson"></a>

```ts
function EffectiveFlagRuleFromJSON(json: any): EffectiveFlagRule
```

#### Parameters <a href="#parameters-188" id="parameters-188"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-203" id="returns-203"></a>

[`EffectiveFlagRule`](../../../api/management-sdk/globals.md#effectiveflagrule)

***

### EffectiveFlagRuleFromJSONTyped() <a href="#effectiveflagrulefromjsontyped" id="effectiveflagrulefromjsontyped"></a>

```ts
function EffectiveFlagRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): EffectiveFlagRule
```

#### Parameters <a href="#parameters-189" id="parameters-189"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-204" id="returns-204"></a>

[`EffectiveFlagRule`](../../../api/management-sdk/globals.md#effectiveflagrule)

***

### EffectiveFlagRuleToJSON() <a href="#effectiveflagruletojson" id="effectiveflagruletojson"></a>

```ts
function EffectiveFlagRuleToJSON(json: any): EffectiveFlagRule
```

#### Parameters <a href="#parameters-190" id="parameters-190"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-205" id="returns-205"></a>

[`EffectiveFlagRule`](../../../api/management-sdk/globals.md#effectiveflagrule)

***

### EffectiveFlagRuleToJSONTyped() <a href="#effectiveflagruletojsontyped" id="effectiveflagruletojsontyped"></a>

```ts
function EffectiveFlagRuleToJSONTyped(value?: null | EffectiveFlagRule, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-191" id="parameters-191"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`EffectiveFlagRule`](../../../api/management-sdk/globals.md#effectiveflagrule)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-206" id="returns-206"></a>

`any`

***

### EntityFlagFromJSON() <a href="#entityflagfromjson" id="entityflagfromjson"></a>

```ts
function EntityFlagFromJSON(json: any): EntityFlag
```

#### Parameters <a href="#parameters-192" id="parameters-192"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-207" id="returns-207"></a>

[`EntityFlag`](../../../api/management-sdk/globals.md#entityflag)

***

### EntityFlagFromJSONTyped() <a href="#entityflagfromjsontyped" id="entityflagfromjsontyped"></a>

```ts
function EntityFlagFromJSONTyped(json: any, ignoreDiscriminator: boolean): EntityFlag
```

#### Parameters <a href="#parameters-193" id="parameters-193"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-208" id="returns-208"></a>

[`EntityFlag`](../../../api/management-sdk/globals.md#entityflag)

***

### EntityFlagsResponseFromJSON() <a href="#entityflagsresponsefromjson" id="entityflagsresponsefromjson"></a>

```ts
function EntityFlagsResponseFromJSON(json: any): EntityFlagsResponse
```

#### Parameters <a href="#parameters-194" id="parameters-194"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-209" id="returns-209"></a>

[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)

***

### EntityFlagsResponseFromJSONTyped() <a href="#entityflagsresponsefromjsontyped" id="entityflagsresponsefromjsontyped"></a>

```ts
function EntityFlagsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): EntityFlagsResponse
```

#### Parameters <a href="#parameters-195" id="parameters-195"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-210" id="returns-210"></a>

[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)

***

### EntityFlagsResponseToJSON() <a href="#entityflagsresponsetojson" id="entityflagsresponsetojson"></a>

```ts
function EntityFlagsResponseToJSON(json: any): EntityFlagsResponse
```

#### Parameters <a href="#parameters-196" id="parameters-196"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-211" id="returns-211"></a>

[`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)

***

### EntityFlagsResponseToJSONTyped() <a href="#entityflagsresponsetojsontyped" id="entityflagsresponsetojsontyped"></a>

```ts
function EntityFlagsResponseToJSONTyped(value?: null | EntityFlagsResponse, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-197" id="parameters-197"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`EntityFlagsResponse`](../../../api/management-sdk/globals.md#entityflagsresponse)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-212" id="returns-212"></a>

`any`

***

### EntityFlagToJSON() <a href="#entityflagtojson" id="entityflagtojson"></a>

```ts
function EntityFlagToJSON(json: any): EntityFlag
```

#### Parameters <a href="#parameters-198" id="parameters-198"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-213" id="returns-213"></a>

[`EntityFlag`](../../../api/management-sdk/globals.md#entityflag)

***

### EntityFlagToJSONTyped() <a href="#entityflagtojsontyped" id="entityflagtojsontyped"></a>

```ts
function EntityFlagToJSONTyped(value?: null | EntityFlag, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-199" id="parameters-199"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`EntityFlag`](../../../api/management-sdk/globals.md#entityflag)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-214" id="returns-214"></a>

`any`

***

### EntityFlagUpdateFromJSON() <a href="#entityflagupdatefromjson" id="entityflagupdatefromjson"></a>

```ts
function EntityFlagUpdateFromJSON(json: any): EntityFlagUpdate
```

#### Parameters <a href="#parameters-200" id="parameters-200"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-215" id="returns-215"></a>

[`EntityFlagUpdate`](../../../api/management-sdk/globals.md#entityflagupdate)

***

### EntityFlagUpdateFromJSONTyped() <a href="#entityflagupdatefromjsontyped" id="entityflagupdatefromjsontyped"></a>

```ts
function EntityFlagUpdateFromJSONTyped(json: any, ignoreDiscriminator: boolean): EntityFlagUpdate
```

#### Parameters <a href="#parameters-201" id="parameters-201"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-216" id="returns-216"></a>

[`EntityFlagUpdate`](../../../api/management-sdk/globals.md#entityflagupdate)

***

### EntityFlagUpdateToJSON() <a href="#entityflagupdatetojson" id="entityflagupdatetojson"></a>

```ts
function EntityFlagUpdateToJSON(json: any): EntityFlagUpdate
```

#### Parameters <a href="#parameters-202" id="parameters-202"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-217" id="returns-217"></a>

[`EntityFlagUpdate`](../../../api/management-sdk/globals.md#entityflagupdate)

***

### EntityFlagUpdateToJSONTyped() <a href="#entityflagupdatetojsontyped" id="entityflagupdatetojsontyped"></a>

```ts
function EntityFlagUpdateToJSONTyped(value?: null | EntityFlagUpdate, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-203" id="parameters-203"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`EntityFlagUpdate`](../../../api/management-sdk/globals.md#entityflagupdate)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-218" id="returns-218"></a>

`any`

***

### EnvironmentFromJSON() <a href="#environmentfromjson" id="environmentfromjson"></a>

```ts
function EnvironmentFromJSON(json: any): Environment
```

#### Parameters <a href="#parameters-204" id="parameters-204"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-219" id="returns-219"></a>

[`Environment`](../../../api/management-sdk/globals.md#environment)

***

### EnvironmentFromJSONTyped() <a href="#environmentfromjsontyped" id="environmentfromjsontyped"></a>

```ts
function EnvironmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): Environment
```

#### Parameters <a href="#parameters-205" id="parameters-205"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-220" id="returns-220"></a>

[`Environment`](../../../api/management-sdk/globals.md#environment)

***

### EnvironmentHeaderCollectionFromJSON() <a href="#environmentheadercollectionfromjson" id="environmentheadercollectionfromjson"></a>

```ts
function EnvironmentHeaderCollectionFromJSON(json: any): EnvironmentHeaderCollection
```

#### Parameters <a href="#parameters-206" id="parameters-206"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-221" id="returns-221"></a>

[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)

***

### EnvironmentHeaderCollectionFromJSONTyped() <a href="#environmentheadercollectionfromjsontyped" id="environmentheadercollectionfromjsontyped"></a>

```ts
function EnvironmentHeaderCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): EnvironmentHeaderCollection
```

#### Parameters <a href="#parameters-207" id="parameters-207"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-222" id="returns-222"></a>

[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)

***

### EnvironmentHeaderCollectionToJSON() <a href="#environmentheadercollectiontojson" id="environmentheadercollectiontojson"></a>

```ts
function EnvironmentHeaderCollectionToJSON(json: any): EnvironmentHeaderCollection
```

#### Parameters <a href="#parameters-208" id="parameters-208"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-223" id="returns-223"></a>

[`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)

***

### EnvironmentHeaderCollectionToJSONTyped() <a href="#environmentheadercollectiontojsontyped" id="environmentheadercollectiontojsontyped"></a>

```ts
function EnvironmentHeaderCollectionToJSONTyped(value?:
  | null
  | EnvironmentHeaderCollection, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-209" id="parameters-209"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`EnvironmentHeaderCollection`](../../../api/management-sdk/globals.md#environmentheadercollection)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-224" id="returns-224"></a>

`any`

***

### EnvironmentHeaderFromJSON() <a href="#environmentheaderfromjson" id="environmentheaderfromjson"></a>

```ts
function EnvironmentHeaderFromJSON(json: any): EnvironmentHeader
```

#### Parameters <a href="#parameters-210" id="parameters-210"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-225" id="returns-225"></a>

[`EnvironmentHeader`](../../../api/management-sdk/globals.md#environmentheader)

***

### EnvironmentHeaderFromJSONTyped() <a href="#environmentheaderfromjsontyped" id="environmentheaderfromjsontyped"></a>

```ts
function EnvironmentHeaderFromJSONTyped(json: any, ignoreDiscriminator: boolean): EnvironmentHeader
```

#### Parameters <a href="#parameters-211" id="parameters-211"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-226" id="returns-226"></a>

[`EnvironmentHeader`](../../../api/management-sdk/globals.md#environmentheader)

***

### EnvironmentHeaderSortByColumnFromJSON() <a href="#environmentheadersortbycolumnfromjson" id="environmentheadersortbycolumnfromjson"></a>

```ts
function EnvironmentHeaderSortByColumnFromJSON(json: any): EnvironmentHeaderSortByColumn
```

#### Parameters <a href="#parameters-212" id="parameters-212"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-227" id="returns-227"></a>

[`EnvironmentHeaderSortByColumn`](../../../api/management-sdk/globals.md#environmentheadersortbycolumn)

***

### EnvironmentHeaderSortByColumnFromJSONTyped() <a href="#environmentheadersortbycolumnfromjsontyped" id="environmentheadersortbycolumnfromjsontyped"></a>

```ts
function EnvironmentHeaderSortByColumnFromJSONTyped(json: any, ignoreDiscriminator: boolean): EnvironmentHeaderSortByColumn
```

#### Parameters <a href="#parameters-213" id="parameters-213"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-228" id="returns-228"></a>

[`EnvironmentHeaderSortByColumn`](../../../api/management-sdk/globals.md#environmentheadersortbycolumn)

***

### EnvironmentHeaderSortByColumnToJSON() <a href="#environmentheadersortbycolumntojson" id="environmentheadersortbycolumntojson"></a>

```ts
function EnvironmentHeaderSortByColumnToJSON(value?:
  | null
  | EnvironmentHeaderSortByColumn): any
```

#### Parameters <a href="#parameters-214" id="parameters-214"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`EnvironmentHeaderSortByColumn`](../../../api/management-sdk/globals.md#environmentheadersortbycolumn)

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-229" id="returns-229"></a>

`any`

***

### EnvironmentHeaderSortByColumnToJSONTyped() <a href="#environmentheadersortbycolumntojsontyped" id="environmentheadersortbycolumntojsontyped"></a>

```ts
function EnvironmentHeaderSortByColumnToJSONTyped(value: any, ignoreDiscriminator: boolean): EnvironmentHeaderSortByColumn
```

#### Parameters <a href="#parameters-215" id="parameters-215"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-230" id="returns-230"></a>

[`EnvironmentHeaderSortByColumn`](../../../api/management-sdk/globals.md#environmentheadersortbycolumn)

***

### EnvironmentHeaderToJSON() <a href="#environmentheadertojson" id="environmentheadertojson"></a>

```ts
function EnvironmentHeaderToJSON(json: any): EnvironmentHeader
```

#### Parameters <a href="#parameters-216" id="parameters-216"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-231" id="returns-231"></a>

[`EnvironmentHeader`](../../../api/management-sdk/globals.md#environmentheader)

***

### EnvironmentHeaderToJSONTyped() <a href="#environmentheadertojsontyped" id="environmentheadertojsontyped"></a>

```ts
function EnvironmentHeaderToJSONTyped(value?: null | EnvironmentHeader, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-217" id="parameters-217"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`EnvironmentHeader`](../../../api/management-sdk/globals.md#environmentheader)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-232" id="returns-232"></a>

`any`

***

### EnvironmentSdkAccessFromJSON() <a href="#environmentsdkaccessfromjson" id="environmentsdkaccessfromjson"></a>

```ts
function EnvironmentSdkAccessFromJSON(json: any): EnvironmentSdkAccess
```

#### Parameters <a href="#parameters-218" id="parameters-218"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-233" id="returns-233"></a>

[`EnvironmentSdkAccess`](../../../api/management-sdk/globals.md#environmentsdkaccess)

***

### EnvironmentSdkAccessFromJSONTyped() <a href="#environmentsdkaccessfromjsontyped" id="environmentsdkaccessfromjsontyped"></a>

```ts
function EnvironmentSdkAccessFromJSONTyped(json: any, ignoreDiscriminator: boolean): EnvironmentSdkAccess
```

#### Parameters <a href="#parameters-219" id="parameters-219"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-234" id="returns-234"></a>

[`EnvironmentSdkAccess`](../../../api/management-sdk/globals.md#environmentsdkaccess)

***

### EnvironmentSdkAccessToJSON() <a href="#environmentsdkaccesstojson" id="environmentsdkaccesstojson"></a>

```ts
function EnvironmentSdkAccessToJSON(json: any): EnvironmentSdkAccess
```

#### Parameters <a href="#parameters-220" id="parameters-220"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-235" id="returns-235"></a>

[`EnvironmentSdkAccess`](../../../api/management-sdk/globals.md#environmentsdkaccess)

***

### EnvironmentSdkAccessToJSONTyped() <a href="#environmentsdkaccesstojsontyped" id="environmentsdkaccesstojsontyped"></a>

```ts
function EnvironmentSdkAccessToJSONTyped(value?: null | EnvironmentSdkAccess, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-221" id="parameters-221"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`EnvironmentSdkAccess`](../../../api/management-sdk/globals.md#environmentsdkaccess)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-236" id="returns-236"></a>

`any`

***

### EnvironmentToJSON() <a href="#environmenttojson" id="environmenttojson"></a>

```ts
function EnvironmentToJSON(json: any): Environment
```

#### Parameters <a href="#parameters-222" id="parameters-222"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-237" id="returns-237"></a>

[`Environment`](../../../api/management-sdk/globals.md#environment)

***

### EnvironmentToJSONTyped() <a href="#environmenttojsontyped" id="environmenttojsontyped"></a>

```ts
function EnvironmentToJSONTyped(value?: null | Environment, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-223" id="parameters-223"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`Environment`](../../../api/management-sdk/globals.md#environment)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-238" id="returns-238"></a>

`any`

***

### ErrorResponseErrorFromJSON() <a href="#errorresponseerrorfromjson" id="errorresponseerrorfromjson"></a>

```ts
function ErrorResponseErrorFromJSON(json: any): ErrorResponseError
```

#### Parameters <a href="#parameters-224" id="parameters-224"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-239" id="returns-239"></a>

[`ErrorResponseError`](../../../api/management-sdk/globals.md#errorresponseerror)

***

### ErrorResponseErrorFromJSONTyped() <a href="#errorresponseerrorfromjsontyped" id="errorresponseerrorfromjsontyped"></a>

```ts
function ErrorResponseErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ErrorResponseError
```

#### Parameters <a href="#parameters-225" id="parameters-225"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-240" id="returns-240"></a>

[`ErrorResponseError`](../../../api/management-sdk/globals.md#errorresponseerror)

***

### ErrorResponseErrorToJSON() <a href="#errorresponseerrortojson" id="errorresponseerrortojson"></a>

```ts
function ErrorResponseErrorToJSON(json: any): ErrorResponseError
```

#### Parameters <a href="#parameters-226" id="parameters-226"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-241" id="returns-241"></a>

[`ErrorResponseError`](../../../api/management-sdk/globals.md#errorresponseerror)

***

### ErrorResponseErrorToJSONTyped() <a href="#errorresponseerrortojsontyped" id="errorresponseerrortojsontyped"></a>

```ts
function ErrorResponseErrorToJSONTyped(value?: null | ErrorResponseError, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-227" id="parameters-227"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`ErrorResponseError`](../../../api/management-sdk/globals.md#errorresponseerror)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-242" id="returns-242"></a>

`any`

***

### ErrorResponseFromJSON() <a href="#errorresponsefromjson" id="errorresponsefromjson"></a>

```ts
function ErrorResponseFromJSON(json: any): ErrorResponse
```

#### Parameters <a href="#parameters-228" id="parameters-228"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-243" id="returns-243"></a>

[`ErrorResponse`](../../../api/management-sdk/globals.md#errorresponse)

***

### ErrorResponseFromJSONTyped() <a href="#errorresponsefromjsontyped" id="errorresponsefromjsontyped"></a>

```ts
function ErrorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ErrorResponse
```

#### Parameters <a href="#parameters-229" id="parameters-229"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-244" id="returns-244"></a>

[`ErrorResponse`](../../../api/management-sdk/globals.md#errorresponse)

***

### ErrorResponseToJSON() <a href="#errorresponsetojson" id="errorresponsetojson"></a>

```ts
function ErrorResponseToJSON(json: any): ErrorResponse
```

#### Parameters <a href="#parameters-230" id="parameters-230"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-245" id="returns-245"></a>

[`ErrorResponse`](../../../api/management-sdk/globals.md#errorresponse)

***

### ErrorResponseToJSONTyped() <a href="#errorresponsetojsontyped" id="errorresponsetojsontyped"></a>

```ts
function ErrorResponseToJSONTyped(value?: null | ErrorResponse, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-231" id="parameters-231"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`ErrorResponse`](../../../api/management-sdk/globals.md#errorresponse)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-246" id="returns-246"></a>

`any`

***

### exists() <a href="#exists" id="exists"></a>

```ts
function exists(json: any, key: string): boolean
```

#### Parameters <a href="#parameters-232" id="parameters-232"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`key`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-247" id="returns-247"></a>

`boolean`

***

### FlagHeaderCollectionFromJSON() <a href="#flagheadercollectionfromjson" id="flagheadercollectionfromjson"></a>

```ts
function FlagHeaderCollectionFromJSON(json: any): FlagHeaderCollection
```

#### Parameters <a href="#parameters-233" id="parameters-233"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-248" id="returns-248"></a>

[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)

***

### FlagHeaderCollectionFromJSONTyped() <a href="#flagheadercollectionfromjsontyped" id="flagheadercollectionfromjsontyped"></a>

```ts
function FlagHeaderCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): FlagHeaderCollection
```

#### Parameters <a href="#parameters-234" id="parameters-234"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-249" id="returns-249"></a>

[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)

***

### FlagHeaderCollectionToJSON() <a href="#flagheadercollectiontojson" id="flagheadercollectiontojson"></a>

```ts
function FlagHeaderCollectionToJSON(json: any): FlagHeaderCollection
```

#### Parameters <a href="#parameters-235" id="parameters-235"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-250" id="returns-250"></a>

[`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)

***

### FlagHeaderCollectionToJSONTyped() <a href="#flagheadercollectiontojsontyped" id="flagheadercollectiontojsontyped"></a>

```ts
function FlagHeaderCollectionToJSONTyped(value?: null | FlagHeaderCollection, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-236" id="parameters-236"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`FlagHeaderCollection`](../../../api/management-sdk/globals.md#flagheadercollection)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-251" id="returns-251"></a>

`any`

***

### FlagHeaderFromJSON() <a href="#flagheaderfromjson" id="flagheaderfromjson"></a>

```ts
function FlagHeaderFromJSON(json: any): FlagHeader
```

#### Parameters <a href="#parameters-237" id="parameters-237"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-252" id="returns-252"></a>

[`FlagHeader`](../../../api/management-sdk/globals.md#flagheader)

***

### FlagHeaderFromJSONTyped() <a href="#flagheaderfromjsontyped" id="flagheaderfromjsontyped"></a>

```ts
function FlagHeaderFromJSONTyped(json: any, ignoreDiscriminator: boolean): FlagHeader
```

#### Parameters <a href="#parameters-238" id="parameters-238"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-253" id="returns-253"></a>

[`FlagHeader`](../../../api/management-sdk/globals.md#flagheader)

***

### FlagHeaderToJSON() <a href="#flagheadertojson" id="flagheadertojson"></a>

```ts
function FlagHeaderToJSON(json: any): FlagHeader
```

#### Parameters <a href="#parameters-239" id="parameters-239"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-254" id="returns-254"></a>

[`FlagHeader`](../../../api/management-sdk/globals.md#flagheader)

***

### FlagHeaderToJSONTyped() <a href="#flagheadertojsontyped" id="flagheadertojsontyped"></a>

```ts
function FlagHeaderToJSONTyped(value?: null | FlagHeader, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-240" id="parameters-240"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`FlagHeader`](../../../api/management-sdk/globals.md#flagheader)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-255" id="returns-255"></a>

`any`

***

### FlagKeyFormatFromJSON() <a href="#flagkeyformatfromjson" id="flagkeyformatfromjson"></a>

```ts
function FlagKeyFormatFromJSON(json: any): FlagKeyFormat
```

#### Parameters <a href="#parameters-241" id="parameters-241"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-256" id="returns-256"></a>

[`FlagKeyFormat`](../../../api/management-sdk/globals.md#flagkeyformat)

***

### FlagKeyFormatFromJSONTyped() <a href="#flagkeyformatfromjsontyped" id="flagkeyformatfromjsontyped"></a>

```ts
function FlagKeyFormatFromJSONTyped(json: any, ignoreDiscriminator: boolean): FlagKeyFormat
```

#### Parameters <a href="#parameters-242" id="parameters-242"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-257" id="returns-257"></a>

[`FlagKeyFormat`](../../../api/management-sdk/globals.md#flagkeyformat)

***

### FlagKeyFormatToJSON() <a href="#flagkeyformattojson" id="flagkeyformattojson"></a>

```ts
function FlagKeyFormatToJSON(value?: null | FlagKeyFormat): any
```

#### Parameters <a href="#parameters-243" id="parameters-243"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`FlagKeyFormat`](../../../api/management-sdk/globals.md#flagkeyformat)

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-258" id="returns-258"></a>

`any`

***

### FlagKeyFormatToJSONTyped() <a href="#flagkeyformattojsontyped" id="flagkeyformattojsontyped"></a>

```ts
function FlagKeyFormatToJSONTyped(value: any, ignoreDiscriminator: boolean): FlagKeyFormat
```

#### Parameters <a href="#parameters-244" id="parameters-244"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-259" id="returns-259"></a>

[`FlagKeyFormat`](../../../api/management-sdk/globals.md#flagkeyformat)

***

### FlagTargetingFromJSON() <a href="#flagtargetingfromjson" id="flagtargetingfromjson"></a>

```ts
function FlagTargetingFromJSON(json: any): FlagTargeting
```

#### Parameters <a href="#parameters-245" id="parameters-245"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-260" id="returns-260"></a>

[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)

***

### FlagTargetingFromJSONTyped() <a href="#flagtargetingfromjsontyped" id="flagtargetingfromjsontyped"></a>

```ts
function FlagTargetingFromJSONTyped(json: any, ignoreDiscriminator: boolean): FlagTargeting
```

#### Parameters <a href="#parameters-246" id="parameters-246"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-261" id="returns-261"></a>

[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)

***

### FlagTargetingToJSON() <a href="#flagtargetingtojson" id="flagtargetingtojson"></a>

```ts
function FlagTargetingToJSON(json: any): FlagTargeting
```

#### Parameters <a href="#parameters-247" id="parameters-247"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-262" id="returns-262"></a>

[`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)

***

### FlagTargetingToJSONTyped() <a href="#flagtargetingtojsontyped" id="flagtargetingtojsontyped"></a>

```ts
function FlagTargetingToJSONTyped(value?: null | FlagTargeting, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-248" id="parameters-248"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`FlagTargeting`](../../../api/management-sdk/globals.md#flagtargeting)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-263" id="returns-263"></a>

`any`

***

### FlagTypeFromJSON() <a href="#flagtypefromjson" id="flagtypefromjson"></a>

```ts
function FlagTypeFromJSON(json: any): FlagType
```

#### Parameters <a href="#parameters-249" id="parameters-249"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-264" id="returns-264"></a>

[`FlagType`](../../../api/management-sdk/globals.md#flagtype)

***

### FlagTypeFromJSONTyped() <a href="#flagtypefromjsontyped" id="flagtypefromjsontyped"></a>

```ts
function FlagTypeFromJSONTyped(json: any, ignoreDiscriminator: boolean): FlagType
```

#### Parameters <a href="#parameters-250" id="parameters-250"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-265" id="returns-265"></a>

[`FlagType`](../../../api/management-sdk/globals.md#flagtype)

***

### FlagTypeToJSON() <a href="#flagtypetojson" id="flagtypetojson"></a>

```ts
function FlagTypeToJSON(value?: null | FlagType): any
```

#### Parameters <a href="#parameters-251" id="parameters-251"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`FlagType`](../../../api/management-sdk/globals.md#flagtype)

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-266" id="returns-266"></a>

`any`

***

### FlagTypeToJSONTyped() <a href="#flagtypetojsontyped" id="flagtypetojsontyped"></a>

```ts
function FlagTypeToJSONTyped(value: any, ignoreDiscriminator: boolean): FlagType
```

#### Parameters <a href="#parameters-252" id="parameters-252"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-267" id="returns-267"></a>

[`FlagType`](../../../api/management-sdk/globals.md#flagtype)

***

### FlagValueFromJSON() <a href="#flagvaluefromjson" id="flagvaluefromjson"></a>

```ts
function FlagValueFromJSON(json: any): FlagValue
```

#### Parameters <a href="#parameters-253" id="parameters-253"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-268" id="returns-268"></a>

[`FlagValue`](../../../api/management-sdk/globals.md#flagvalue)

***

### FlagValueFromJSONTyped() <a href="#flagvaluefromjsontyped" id="flagvaluefromjsontyped"></a>

```ts
function FlagValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): FlagValue
```

#### Parameters <a href="#parameters-254" id="parameters-254"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-269" id="returns-269"></a>

[`FlagValue`](../../../api/management-sdk/globals.md#flagvalue)

***

### FlagValueTargetingFromJSON() <a href="#flagvaluetargetingfromjson" id="flagvaluetargetingfromjson"></a>

```ts
function FlagValueTargetingFromJSON(json: any): FlagValueTargeting
```

#### Parameters <a href="#parameters-255" id="parameters-255"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-270" id="returns-270"></a>

[`FlagValueTargeting`](../../../api/management-sdk/globals.md#flagvaluetargeting)

***

### FlagValueTargetingFromJSONTyped() <a href="#flagvaluetargetingfromjsontyped" id="flagvaluetargetingfromjsontyped"></a>

```ts
function FlagValueTargetingFromJSONTyped(json: any, ignoreDiscriminator: boolean): FlagValueTargeting
```

#### Parameters <a href="#parameters-256" id="parameters-256"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-271" id="returns-271"></a>

[`FlagValueTargeting`](../../../api/management-sdk/globals.md#flagvaluetargeting)

***

### FlagValueTargetingToJSON() <a href="#flagvaluetargetingtojson" id="flagvaluetargetingtojson"></a>

```ts
function FlagValueTargetingToJSON(json: any): FlagValueTargeting
```

#### Parameters <a href="#parameters-257" id="parameters-257"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-272" id="returns-272"></a>

[`FlagValueTargeting`](../../../api/management-sdk/globals.md#flagvaluetargeting)

***

### FlagValueTargetingToJSONTyped() <a href="#flagvaluetargetingtojsontyped" id="flagvaluetargetingtojsontyped"></a>

```ts
function FlagValueTargetingToJSONTyped(value?: null | FlagValueTargeting, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-258" id="parameters-258"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`FlagValueTargeting`](../../../api/management-sdk/globals.md#flagvaluetargeting)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-273" id="returns-273"></a>

`any`

***

### FlagValueToJSON() <a href="#flagvaluetojson" id="flagvaluetojson"></a>

```ts
function FlagValueToJSON(value?: null | "true"): any
```

#### Parameters <a href="#parameters-259" id="parameters-259"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| `"true"`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-274" id="returns-274"></a>

`any`

***

### FlagValueToJSONTyped() <a href="#flagvaluetojsontyped" id="flagvaluetojsontyped"></a>

```ts
function FlagValueToJSONTyped(value: any, ignoreDiscriminator: boolean): FlagValue
```

#### Parameters <a href="#parameters-260" id="parameters-260"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-275" id="returns-275"></a>

[`FlagValue`](../../../api/management-sdk/globals.md#flagvalue)

***

### instanceOfApp() <a href="#instanceofapp" id="instanceofapp"></a>

```ts
function instanceOfApp(value: object): value is App
```

Check if a given object implements the App interface.

#### Parameters <a href="#parameters-261" id="parameters-261"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-276" id="returns-276"></a>

`value is App`

***

### instanceOfAppHeader() <a href="#instanceofappheader" id="instanceofappheader"></a>

```ts
function instanceOfAppHeader(value: object): value is AppHeader
```

Check if a given object implements the AppHeader interface.

#### Parameters <a href="#parameters-262" id="parameters-262"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-277" id="returns-277"></a>

`value is AppHeader`

***

### instanceOfAppHeaderCollection() <a href="#instanceofappheadercollection" id="instanceofappheadercollection"></a>

```ts
function instanceOfAppHeaderCollection(value: object): value is AppHeaderCollection
```

Check if a given object implements the AppHeaderCollection interface.

#### Parameters <a href="#parameters-263" id="parameters-263"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-278" id="returns-278"></a>

`value is AppHeaderCollection`

***

### instanceOfCreateFlag200Response() <a href="#instanceofcreateflag200response" id="instanceofcreateflag200response"></a>

```ts
function instanceOfCreateFlag200Response(value: object): value is CreateFlag200Response
```

Check if a given object implements the CreateFlag200Response interface.

#### Parameters <a href="#parameters-264" id="parameters-264"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-279" id="returns-279"></a>

`value is CreateFlag200Response`

***

### instanceOfCreateFlag200ResponseFlag() <a href="#instanceofcreateflag200responseflag" id="instanceofcreateflag200responseflag"></a>

```ts
function instanceOfCreateFlag200ResponseFlag(value: object): value is CreateFlag200ResponseFlag
```

Check if a given object implements the CreateFlag200ResponseFlag interface.

#### Parameters <a href="#parameters-265" id="parameters-265"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-280" id="returns-280"></a>

`value is CreateFlag200ResponseFlag`

***

### instanceOfCreateFlagRequest() <a href="#instanceofcreateflagrequest" id="instanceofcreateflagrequest"></a>

```ts
function instanceOfCreateFlagRequest(value: object): value is CreateFlagRequest
```

Check if a given object implements the CreateFlagRequest interface.

#### Parameters <a href="#parameters-266" id="parameters-266"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-281" id="returns-281"></a>

`value is CreateFlagRequest`

***

### instanceOfDeleteCompanyRequest() <a href="#instanceofdeletecompanyrequest" id="instanceofdeletecompanyrequest"></a>

```ts
function instanceOfDeleteCompanyRequest(value: object): value is DeleteCompanyRequest
```

Check if a given object implements the DeleteCompanyRequest interface.

#### Parameters <a href="#parameters-267" id="parameters-267"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-282" id="returns-282"></a>

`value is DeleteCompanyRequest`

***

### instanceOfEffectiveFlagFilterConstant() <a href="#instanceofeffectiveflagfilterconstant" id="instanceofeffectiveflagfilterconstant"></a>

```ts
function instanceOfEffectiveFlagFilterConstant(value: object): value is EffectiveFlagFilterConstant
```

Check if a given object implements the EffectiveFlagFilterConstant interface.

#### Parameters <a href="#parameters-268" id="parameters-268"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-283" id="returns-283"></a>

`value is EffectiveFlagFilterConstant`

***

### instanceOfEffectiveFlagFilterContext() <a href="#instanceofeffectiveflagfiltercontext" id="instanceofeffectiveflagfiltercontext"></a>

```ts
function instanceOfEffectiveFlagFilterContext(value: object): value is EffectiveFlagFilterContext
```

Check if a given object implements the EffectiveFlagFilterContext interface.

#### Parameters <a href="#parameters-269" id="parameters-269"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-284" id="returns-284"></a>

`value is EffectiveFlagFilterContext`

***

### instanceOfEffectiveFlagFilterGroup() <a href="#instanceofeffectiveflagfiltergroup" id="instanceofeffectiveflagfiltergroup"></a>

```ts
function instanceOfEffectiveFlagFilterGroup(value: object): value is EffectiveFlagFilterGroup
```

Check if a given object implements the EffectiveFlagFilterGroup interface.

#### Parameters <a href="#parameters-270" id="parameters-270"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-285" id="returns-285"></a>

`value is EffectiveFlagFilterGroup`

***

### instanceOfEffectiveFlagFilterNegation() <a href="#instanceofeffectiveflagfilternegation" id="instanceofeffectiveflagfilternegation"></a>

```ts
function instanceOfEffectiveFlagFilterNegation(value: object): value is EffectiveFlagFilterNegation
```

Check if a given object implements the EffectiveFlagFilterNegation interface.

#### Parameters <a href="#parameters-271" id="parameters-271"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-286" id="returns-286"></a>

`value is EffectiveFlagFilterNegation`

***

### instanceOfEffectiveFlagFilterRolloutPercentage() <a href="#instanceofeffectiveflagfilterrolloutpercentage" id="instanceofeffectiveflagfilterrolloutpercentage"></a>

```ts
function instanceOfEffectiveFlagFilterRolloutPercentage(value: object): value is EffectiveFlagFilterRolloutPercentage
```

Check if a given object implements the EffectiveFlagFilterRolloutPercentage interface.

#### Parameters <a href="#parameters-272" id="parameters-272"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-287" id="returns-287"></a>

`value is EffectiveFlagFilterRolloutPercentage`

***

### instanceOfEffectiveFlagRule() <a href="#instanceofeffectiveflagrule" id="instanceofeffectiveflagrule"></a>

```ts
function instanceOfEffectiveFlagRule(value: object): value is EffectiveFlagRule
```

Check if a given object implements the EffectiveFlagRule interface.

#### Parameters <a href="#parameters-273" id="parameters-273"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-288" id="returns-288"></a>

`value is EffectiveFlagRule`

***

### instanceOfEntityFlag() <a href="#instanceofentityflag" id="instanceofentityflag"></a>

```ts
function instanceOfEntityFlag(value: object): value is EntityFlag
```

Check if a given object implements the EntityFlag interface.

#### Parameters <a href="#parameters-274" id="parameters-274"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-289" id="returns-289"></a>

`value is EntityFlag`

***

### instanceOfEntityFlagsResponse() <a href="#instanceofentityflagsresponse" id="instanceofentityflagsresponse"></a>

```ts
function instanceOfEntityFlagsResponse(value: object): value is EntityFlagsResponse
```

Check if a given object implements the EntityFlagsResponse interface.

#### Parameters <a href="#parameters-275" id="parameters-275"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-290" id="returns-290"></a>

`value is EntityFlagsResponse`

***

### instanceOfEntityFlagUpdate() <a href="#instanceofentityflagupdate" id="instanceofentityflagupdate"></a>

```ts
function instanceOfEntityFlagUpdate(value: object): value is EntityFlagUpdate
```

Check if a given object implements the EntityFlagUpdate interface.

#### Parameters <a href="#parameters-276" id="parameters-276"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-291" id="returns-291"></a>

`value is EntityFlagUpdate`

***

### instanceOfEnvironment() <a href="#instanceofenvironment" id="instanceofenvironment"></a>

```ts
function instanceOfEnvironment(value: object): value is Environment
```

Check if a given object implements the Environment interface.

#### Parameters <a href="#parameters-277" id="parameters-277"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-292" id="returns-292"></a>

`value is Environment`

***

### instanceOfEnvironmentHeader() <a href="#instanceofenvironmentheader" id="instanceofenvironmentheader"></a>

```ts
function instanceOfEnvironmentHeader(value: object): value is EnvironmentHeader
```

Check if a given object implements the EnvironmentHeader interface.

#### Parameters <a href="#parameters-278" id="parameters-278"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-293" id="returns-293"></a>

`value is EnvironmentHeader`

***

### instanceOfEnvironmentHeaderCollection() <a href="#instanceofenvironmentheadercollection" id="instanceofenvironmentheadercollection"></a>

```ts
function instanceOfEnvironmentHeaderCollection(value: object): value is EnvironmentHeaderCollection
```

Check if a given object implements the EnvironmentHeaderCollection interface.

#### Parameters <a href="#parameters-279" id="parameters-279"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-294" id="returns-294"></a>

`value is EnvironmentHeaderCollection`

***

### instanceOfEnvironmentHeaderSortByColumn() <a href="#instanceofenvironmentheadersortbycolumn" id="instanceofenvironmentheadersortbycolumn"></a>

```ts
function instanceOfEnvironmentHeaderSortByColumn(value: any): boolean
```

#### Parameters <a href="#parameters-280" id="parameters-280"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-295" id="returns-295"></a>

`boolean`

***

### instanceOfEnvironmentSdkAccess() <a href="#instanceofenvironmentsdkaccess" id="instanceofenvironmentsdkaccess"></a>

```ts
function instanceOfEnvironmentSdkAccess(value: object): value is EnvironmentSdkAccess
```

Check if a given object implements the EnvironmentSdkAccess interface.

#### Parameters <a href="#parameters-281" id="parameters-281"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-296" id="returns-296"></a>

`value is EnvironmentSdkAccess`

***

### instanceOfErrorResponse() <a href="#instanceoferrorresponse" id="instanceoferrorresponse"></a>

```ts
function instanceOfErrorResponse(value: object): value is ErrorResponse
```

Check if a given object implements the ErrorResponse interface.

#### Parameters <a href="#parameters-282" id="parameters-282"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-297" id="returns-297"></a>

`value is ErrorResponse`

***

### instanceOfErrorResponseError() <a href="#instanceoferrorresponseerror" id="instanceoferrorresponseerror"></a>

```ts
function instanceOfErrorResponseError(value: object): value is ErrorResponseError
```

Check if a given object implements the ErrorResponseError interface.

#### Parameters <a href="#parameters-283" id="parameters-283"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-298" id="returns-298"></a>

`value is ErrorResponseError`

***

### instanceOfFlagHeader() <a href="#instanceofflagheader" id="instanceofflagheader"></a>

```ts
function instanceOfFlagHeader(value: object): value is FlagHeader
```

Check if a given object implements the FlagHeader interface.

#### Parameters <a href="#parameters-284" id="parameters-284"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-299" id="returns-299"></a>

`value is FlagHeader`

***

### instanceOfFlagHeaderCollection() <a href="#instanceofflagheadercollection" id="instanceofflagheadercollection"></a>

```ts
function instanceOfFlagHeaderCollection(value: object): value is FlagHeaderCollection
```

Check if a given object implements the FlagHeaderCollection interface.

#### Parameters <a href="#parameters-285" id="parameters-285"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-300" id="returns-300"></a>

`value is FlagHeaderCollection`

***

### instanceOfFlagKeyFormat() <a href="#instanceofflagkeyformat" id="instanceofflagkeyformat"></a>

```ts
function instanceOfFlagKeyFormat(value: any): boolean
```

#### Parameters <a href="#parameters-286" id="parameters-286"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-301" id="returns-301"></a>

`boolean`

***

### instanceOfFlagTargeting() <a href="#instanceofflagtargeting" id="instanceofflagtargeting"></a>

```ts
function instanceOfFlagTargeting(value: object): value is FlagTargeting
```

Check if a given object implements the FlagTargeting interface.

#### Parameters <a href="#parameters-287" id="parameters-287"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-302" id="returns-302"></a>

`value is FlagTargeting`

***

### instanceOfFlagType() <a href="#instanceofflagtype" id="instanceofflagtype"></a>

```ts
function instanceOfFlagType(value: any): boolean
```

#### Parameters <a href="#parameters-288" id="parameters-288"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-303" id="returns-303"></a>

`boolean`

***

### instanceOfFlagValue() <a href="#instanceofflagvalue" id="instanceofflagvalue"></a>

```ts
function instanceOfFlagValue(value: any): boolean
```

#### Parameters <a href="#parameters-289" id="parameters-289"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-304" id="returns-304"></a>

`boolean`

***

### instanceOfFlagValueTargeting() <a href="#instanceofflagvaluetargeting" id="instanceofflagvaluetargeting"></a>

```ts
function instanceOfFlagValueTargeting(value: object): value is FlagValueTargeting
```

Check if a given object implements the FlagValueTargeting interface.

#### Parameters <a href="#parameters-290" id="parameters-290"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-305" id="returns-305"></a>

`value is FlagValueTargeting`

***

### instanceOfOrgHeader() <a href="#instanceoforgheader" id="instanceoforgheader"></a>

```ts
function instanceOfOrgHeader(value: object): value is OrgHeader
```

Check if a given object implements the OrgHeader interface.

#### Parameters <a href="#parameters-291" id="parameters-291"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-306" id="returns-306"></a>

`value is OrgHeader`

***

### instanceOfReflagUserHeader() <a href="#instanceofreflaguserheader" id="instanceofreflaguserheader"></a>

```ts
function instanceOfReflagUserHeader(value: object): value is ReflagUserHeader
```

Check if a given object implements the ReflagUserHeader interface.

#### Parameters <a href="#parameters-292" id="parameters-292"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-307" id="returns-307"></a>

`value is ReflagUserHeader`

***

### instanceOfSchema0() <a href="#instanceofschema0" id="instanceofschema0"></a>

```ts
function instanceOfSchema0(value: object): value is Schema0
```

Check if a given object implements the Schema0 interface.

#### Parameters <a href="#parameters-293" id="parameters-293"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-308" id="returns-308"></a>

`value is Schema0`

***

### instanceOfSchema1() <a href="#instanceofschema1" id="instanceofschema1"></a>

```ts
function instanceOfSchema1(value: object): value is Schema1
```

Check if a given object implements the Schema1 interface.

#### Parameters <a href="#parameters-294" id="parameters-294"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-309" id="returns-309"></a>

`value is Schema1`

***

### instanceOfSegmentHeader() <a href="#instanceofsegmentheader" id="instanceofsegmentheader"></a>

```ts
function instanceOfSegmentHeader(value: object): value is SegmentHeader
```

Check if a given object implements the SegmentHeader interface.

#### Parameters <a href="#parameters-295" id="parameters-295"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-310" id="returns-310"></a>

`value is SegmentHeader`

***

### instanceOfSegmentType() <a href="#instanceofsegmenttype" id="instanceofsegmenttype"></a>

```ts
function instanceOfSegmentType(value: any): boolean
```

#### Parameters <a href="#parameters-296" id="parameters-296"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-311" id="returns-311"></a>

`boolean`

***

### instanceOfSortOrder() <a href="#instanceofsortorder" id="instanceofsortorder"></a>

```ts
function instanceOfSortOrder(value: any): boolean
```

#### Parameters <a href="#parameters-297" id="parameters-297"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-312" id="returns-312"></a>

`boolean`

***

### instanceOfStageHeader() <a href="#instanceofstageheader" id="instanceofstageheader"></a>

```ts
function instanceOfStageHeader(value: object): value is StageHeader
```

Check if a given object implements the StageHeader interface.

#### Parameters <a href="#parameters-298" id="parameters-298"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-313" id="returns-313"></a>

`value is StageHeader`

***

### instanceOfUpdateEntityFlagsBody() <a href="#instanceofupdateentityflagsbody" id="instanceofupdateentityflagsbody"></a>

```ts
function instanceOfUpdateEntityFlagsBody(value: object): value is UpdateEntityFlagsBody
```

Check if a given object implements the UpdateEntityFlagsBody interface.

#### Parameters <a href="#parameters-299" id="parameters-299"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-314" id="returns-314"></a>

`value is UpdateEntityFlagsBody`

***

### instanceOfUpdateEntityFlagsResponse() <a href="#instanceofupdateentityflagsresponse" id="instanceofupdateentityflagsresponse"></a>

```ts
function instanceOfUpdateEntityFlagsResponse(value: object): value is UpdateEntityFlagsResponse
```

Check if a given object implements the UpdateEntityFlagsResponse interface.

#### Parameters <a href="#parameters-300" id="parameters-300"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-315" id="returns-315"></a>

`value is UpdateEntityFlagsResponse`

***

### instanceOfUpdateFlagRequest() <a href="#instanceofupdateflagrequest" id="instanceofupdateflagrequest"></a>

```ts
function instanceOfUpdateFlagRequest(value: object): value is UpdateFlagRequest
```

Check if a given object implements the UpdateFlagRequest interface.

#### Parameters <a href="#parameters-301" id="parameters-301"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-316" id="returns-316"></a>

`value is UpdateFlagRequest`

***

### instanceOfUpdateFlagRequestTargeting() <a href="#instanceofupdateflagrequesttargeting" id="instanceofupdateflagrequesttargeting"></a>

```ts
function instanceOfUpdateFlagRequestTargeting(value: object): value is UpdateFlagRequestTargeting
```

Check if a given object implements the UpdateFlagRequestTargeting interface.

#### Parameters <a href="#parameters-302" id="parameters-302"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-317" id="returns-317"></a>

`value is UpdateFlagRequestTargeting`

***

### instanceOfUpsertCompany200Response() <a href="#instanceofupsertcompany200response" id="instanceofupsertcompany200response"></a>

```ts
function instanceOfUpsertCompany200Response(value: object): value is UpsertCompany200Response
```

Check if a given object implements the UpsertCompany200Response interface.

#### Parameters <a href="#parameters-303" id="parameters-303"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-318" id="returns-318"></a>

`value is UpsertCompany200Response`

***

### instanceOfUpsertCompanyRequest() <a href="#instanceofupsertcompanyrequest" id="instanceofupsertcompanyrequest"></a>

```ts
function instanceOfUpsertCompanyRequest(value: object): value is UpsertCompanyRequest
```

Check if a given object implements the UpsertCompanyRequest interface.

#### Parameters <a href="#parameters-304" id="parameters-304"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-319" id="returns-319"></a>

`value is UpsertCompanyRequest`

***

### instanceOfUpsertUser200Response() <a href="#instanceofupsertuser200response" id="instanceofupsertuser200response"></a>

```ts
function instanceOfUpsertUser200Response(value: object): value is UpsertUser200Response
```

Check if a given object implements the UpsertUser200Response interface.

#### Parameters <a href="#parameters-305" id="parameters-305"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-320" id="returns-320"></a>

`value is UpsertUser200Response`

***

### instanceOfUpsertUserRequest() <a href="#instanceofupsertuserrequest" id="instanceofupsertuserrequest"></a>

```ts
function instanceOfUpsertUserRequest(value: object): value is UpsertUserRequest
```

Check if a given object implements the UpsertUserRequest interface.

#### Parameters <a href="#parameters-306" id="parameters-306"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-321" id="returns-321"></a>

`value is UpsertUserRequest`

***

### mapValues() <a href="#mapvalues" id="mapvalues"></a>

```ts
function mapValues(data: any, fn: (item: any) => any): {}
```

#### Parameters <a href="#parameters-307" id="parameters-307"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`data`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`fn`

</td>
<td>

(`item`: `any`) => `any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-322" id="returns-322"></a>

```ts
{}
```

***

### OrgHeaderFromJSON() <a href="#orgheaderfromjson" id="orgheaderfromjson"></a>

```ts
function OrgHeaderFromJSON(json: any): OrgHeader
```

#### Parameters <a href="#parameters-308" id="parameters-308"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-323" id="returns-323"></a>

[`OrgHeader`](../../../api/management-sdk/globals.md#orgheader)

***

### OrgHeaderFromJSONTyped() <a href="#orgheaderfromjsontyped" id="orgheaderfromjsontyped"></a>

```ts
function OrgHeaderFromJSONTyped(json: any, ignoreDiscriminator: boolean): OrgHeader
```

#### Parameters <a href="#parameters-309" id="parameters-309"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-324" id="returns-324"></a>

[`OrgHeader`](../../../api/management-sdk/globals.md#orgheader)

***

### OrgHeaderToJSON() <a href="#orgheadertojson" id="orgheadertojson"></a>

```ts
function OrgHeaderToJSON(json: any): OrgHeader
```

#### Parameters <a href="#parameters-310" id="parameters-310"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-325" id="returns-325"></a>

[`OrgHeader`](../../../api/management-sdk/globals.md#orgheader)

***

### OrgHeaderToJSONTyped() <a href="#orgheadertojsontyped" id="orgheadertojsontyped"></a>

```ts
function OrgHeaderToJSONTyped(value?: null | OrgHeader, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-311" id="parameters-311"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`OrgHeader`](../../../api/management-sdk/globals.md#orgheader)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-326" id="returns-326"></a>

`any`

***

### querystring() <a href="#querystring" id="querystring"></a>

```ts
function querystring(params: HTTPQuery, prefix: string): string
```

#### Parameters <a href="#parameters-312" id="parameters-312"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`params`

</td>
<td>

[`HTTPQuery`](../../../api/management-sdk/globals.md#httpquery)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`prefix`

</td>
<td>

`string`

</td>
<td>

`''`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-327" id="returns-327"></a>

`string`

***

### ReflagUserHeaderFromJSON() <a href="#reflaguserheaderfromjson" id="reflaguserheaderfromjson"></a>

```ts
function ReflagUserHeaderFromJSON(json: any): ReflagUserHeader
```

#### Parameters <a href="#parameters-313" id="parameters-313"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-328" id="returns-328"></a>

[`ReflagUserHeader`](../../../api/management-sdk/globals.md#reflaguserheader)

***

### ReflagUserHeaderFromJSONTyped() <a href="#reflaguserheaderfromjsontyped" id="reflaguserheaderfromjsontyped"></a>

```ts
function ReflagUserHeaderFromJSONTyped(json: any, ignoreDiscriminator: boolean): ReflagUserHeader
```

#### Parameters <a href="#parameters-314" id="parameters-314"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-329" id="returns-329"></a>

[`ReflagUserHeader`](../../../api/management-sdk/globals.md#reflaguserheader)

***

### ReflagUserHeaderToJSON() <a href="#reflaguserheadertojson" id="reflaguserheadertojson"></a>

```ts
function ReflagUserHeaderToJSON(json: any): ReflagUserHeader
```

#### Parameters <a href="#parameters-315" id="parameters-315"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-330" id="returns-330"></a>

[`ReflagUserHeader`](../../../api/management-sdk/globals.md#reflaguserheader)

***

### ReflagUserHeaderToJSONTyped() <a href="#reflaguserheadertojsontyped" id="reflaguserheadertojsontyped"></a>

```ts
function ReflagUserHeaderToJSONTyped(value?: null | ReflagUserHeader, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-316" id="parameters-316"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`ReflagUserHeader`](../../../api/management-sdk/globals.md#reflaguserheader)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-331" id="returns-331"></a>

`any`

***

### Schema0FromJSON() <a href="#schema0fromjson" id="schema0fromjson"></a>

```ts
function Schema0FromJSON(json: any): Schema0
```

#### Parameters <a href="#parameters-317" id="parameters-317"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-332" id="returns-332"></a>

[`Schema0`](../../../api/management-sdk/globals.md#schema0)

***

### Schema0FromJSONTyped() <a href="#schema0fromjsontyped" id="schema0fromjsontyped"></a>

```ts
function Schema0FromJSONTyped(json: any, ignoreDiscriminator: boolean): Schema0
```

#### Parameters <a href="#parameters-318" id="parameters-318"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-333" id="returns-333"></a>

[`Schema0`](../../../api/management-sdk/globals.md#schema0)

***

### Schema0ToJSON() <a href="#schema0tojson" id="schema0tojson"></a>

```ts
function Schema0ToJSON(json: any): Schema0
```

#### Parameters <a href="#parameters-319" id="parameters-319"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-334" id="returns-334"></a>

[`Schema0`](../../../api/management-sdk/globals.md#schema0)

***

### Schema0ToJSONTyped() <a href="#schema0tojsontyped" id="schema0tojsontyped"></a>

```ts
function Schema0ToJSONTyped(value?: null | Schema0, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-320" id="parameters-320"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`Schema0`](../../../api/management-sdk/globals.md#schema0)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-335" id="returns-335"></a>

`any`

***

### Schema1FromJSON() <a href="#schema1fromjson" id="schema1fromjson"></a>

```ts
function Schema1FromJSON(json: any): Schema1
```

#### Parameters <a href="#parameters-321" id="parameters-321"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-336" id="returns-336"></a>

[`Schema1`](../../../api/management-sdk/globals.md#schema1)

***

### Schema1FromJSONTyped() <a href="#schema1fromjsontyped" id="schema1fromjsontyped"></a>

```ts
function Schema1FromJSONTyped(json: any, ignoreDiscriminator: boolean): Schema1
```

#### Parameters <a href="#parameters-322" id="parameters-322"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-337" id="returns-337"></a>

[`Schema1`](../../../api/management-sdk/globals.md#schema1)

***

### Schema1ToJSON() <a href="#schema1tojson" id="schema1tojson"></a>

```ts
function Schema1ToJSON(json: any): Schema1
```

#### Parameters <a href="#parameters-323" id="parameters-323"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-338" id="returns-338"></a>

[`Schema1`](../../../api/management-sdk/globals.md#schema1)

***

### Schema1ToJSONTyped() <a href="#schema1tojsontyped" id="schema1tojsontyped"></a>

```ts
function Schema1ToJSONTyped(value?: null | Schema1, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-324" id="parameters-324"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`Schema1`](../../../api/management-sdk/globals.md#schema1)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-339" id="returns-339"></a>

`any`

***

### SegmentHeaderFromJSON() <a href="#segmentheaderfromjson" id="segmentheaderfromjson"></a>

```ts
function SegmentHeaderFromJSON(json: any): SegmentHeader
```

#### Parameters <a href="#parameters-325" id="parameters-325"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-340" id="returns-340"></a>

[`SegmentHeader`](../../../api/management-sdk/globals.md#segmentheader)

***

### SegmentHeaderFromJSONTyped() <a href="#segmentheaderfromjsontyped" id="segmentheaderfromjsontyped"></a>

```ts
function SegmentHeaderFromJSONTyped(json: any, ignoreDiscriminator: boolean): SegmentHeader
```

#### Parameters <a href="#parameters-326" id="parameters-326"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-341" id="returns-341"></a>

[`SegmentHeader`](../../../api/management-sdk/globals.md#segmentheader)

***

### SegmentHeaderToJSON() <a href="#segmentheadertojson" id="segmentheadertojson"></a>

```ts
function SegmentHeaderToJSON(json: any): SegmentHeader
```

#### Parameters <a href="#parameters-327" id="parameters-327"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-342" id="returns-342"></a>

[`SegmentHeader`](../../../api/management-sdk/globals.md#segmentheader)

***

### SegmentHeaderToJSONTyped() <a href="#segmentheadertojsontyped" id="segmentheadertojsontyped"></a>

```ts
function SegmentHeaderToJSONTyped(value?: null | SegmentHeader, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-328" id="parameters-328"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`SegmentHeader`](../../../api/management-sdk/globals.md#segmentheader)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-343" id="returns-343"></a>

`any`

***

### SegmentTypeFromJSON() <a href="#segmenttypefromjson" id="segmenttypefromjson"></a>

```ts
function SegmentTypeFromJSON(json: any): SegmentType
```

#### Parameters <a href="#parameters-329" id="parameters-329"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-344" id="returns-344"></a>

[`SegmentType`](../../../api/management-sdk/globals.md#segmenttype)

***

### SegmentTypeFromJSONTyped() <a href="#segmenttypefromjsontyped" id="segmenttypefromjsontyped"></a>

```ts
function SegmentTypeFromJSONTyped(json: any, ignoreDiscriminator: boolean): SegmentType
```

#### Parameters <a href="#parameters-330" id="parameters-330"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-345" id="returns-345"></a>

[`SegmentType`](../../../api/management-sdk/globals.md#segmenttype)

***

### SegmentTypeToJSON() <a href="#segmenttypetojson" id="segmenttypetojson"></a>

```ts
function SegmentTypeToJSON(value?: null | SegmentType): any
```

#### Parameters <a href="#parameters-331" id="parameters-331"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`SegmentType`](../../../api/management-sdk/globals.md#segmenttype)

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-346" id="returns-346"></a>

`any`

***

### SegmentTypeToJSONTyped() <a href="#segmenttypetojsontyped" id="segmenttypetojsontyped"></a>

```ts
function SegmentTypeToJSONTyped(value: any, ignoreDiscriminator: boolean): SegmentType
```

#### Parameters <a href="#parameters-332" id="parameters-332"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-347" id="returns-347"></a>

[`SegmentType`](../../../api/management-sdk/globals.md#segmenttype)

***

### SortOrderFromJSON() <a href="#sortorderfromjson" id="sortorderfromjson"></a>

```ts
function SortOrderFromJSON(json: any): SortOrder
```

#### Parameters <a href="#parameters-333" id="parameters-333"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-348" id="returns-348"></a>

[`SortOrder`](../../../api/management-sdk/globals.md#sortorder)

***

### SortOrderFromJSONTyped() <a href="#sortorderfromjsontyped" id="sortorderfromjsontyped"></a>

```ts
function SortOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): SortOrder
```

#### Parameters <a href="#parameters-334" id="parameters-334"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-349" id="returns-349"></a>

[`SortOrder`](../../../api/management-sdk/globals.md#sortorder)

***

### SortOrderToJSON() <a href="#sortordertojson" id="sortordertojson"></a>

```ts
function SortOrderToJSON(value?: null | SortOrder): any
```

#### Parameters <a href="#parameters-335" id="parameters-335"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`SortOrder`](../../../api/management-sdk/globals.md#sortorder)

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-350" id="returns-350"></a>

`any`

***

### SortOrderToJSONTyped() <a href="#sortordertojsontyped" id="sortordertojsontyped"></a>

```ts
function SortOrderToJSONTyped(value: any, ignoreDiscriminator: boolean): SortOrder
```

#### Parameters <a href="#parameters-336" id="parameters-336"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-351" id="returns-351"></a>

[`SortOrder`](../../../api/management-sdk/globals.md#sortorder)

***

### StageHeaderFromJSON() <a href="#stageheaderfromjson" id="stageheaderfromjson"></a>

```ts
function StageHeaderFromJSON(json: any): StageHeader
```

#### Parameters <a href="#parameters-337" id="parameters-337"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-352" id="returns-352"></a>

[`StageHeader`](../../../api/management-sdk/globals.md#stageheader)

***

### StageHeaderFromJSONTyped() <a href="#stageheaderfromjsontyped" id="stageheaderfromjsontyped"></a>

```ts
function StageHeaderFromJSONTyped(json: any, ignoreDiscriminator: boolean): StageHeader
```

#### Parameters <a href="#parameters-338" id="parameters-338"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-353" id="returns-353"></a>

[`StageHeader`](../../../api/management-sdk/globals.md#stageheader)

***

### StageHeaderToJSON() <a href="#stageheadertojson" id="stageheadertojson"></a>

```ts
function StageHeaderToJSON(json: any): StageHeader
```

#### Parameters <a href="#parameters-339" id="parameters-339"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-354" id="returns-354"></a>

[`StageHeader`](../../../api/management-sdk/globals.md#stageheader)

***

### StageHeaderToJSONTyped() <a href="#stageheadertojsontyped" id="stageheadertojsontyped"></a>

```ts
function StageHeaderToJSONTyped(value?: null | StageHeader, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-340" id="parameters-340"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`StageHeader`](../../../api/management-sdk/globals.md#stageheader)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-355" id="returns-355"></a>

`any`

***

### UpdateEntityFlagsBodyFromJSON() <a href="#updateentityflagsbodyfromjson" id="updateentityflagsbodyfromjson"></a>

```ts
function UpdateEntityFlagsBodyFromJSON(json: any): UpdateEntityFlagsBody
```

#### Parameters <a href="#parameters-341" id="parameters-341"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-356" id="returns-356"></a>

[`UpdateEntityFlagsBody`](../../../api/management-sdk/globals.md#updateentityflagsbody)

***

### UpdateEntityFlagsBodyFromJSONTyped() <a href="#updateentityflagsbodyfromjsontyped" id="updateentityflagsbodyfromjsontyped"></a>

```ts
function UpdateEntityFlagsBodyFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEntityFlagsBody
```

#### Parameters <a href="#parameters-342" id="parameters-342"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-357" id="returns-357"></a>

[`UpdateEntityFlagsBody`](../../../api/management-sdk/globals.md#updateentityflagsbody)

***

### UpdateEntityFlagsBodyToJSON() <a href="#updateentityflagsbodytojson" id="updateentityflagsbodytojson"></a>

```ts
function UpdateEntityFlagsBodyToJSON(json: any): UpdateEntityFlagsBody
```

#### Parameters <a href="#parameters-343" id="parameters-343"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-358" id="returns-358"></a>

[`UpdateEntityFlagsBody`](../../../api/management-sdk/globals.md#updateentityflagsbody)

***

### UpdateEntityFlagsBodyToJSONTyped() <a href="#updateentityflagsbodytojsontyped" id="updateentityflagsbodytojsontyped"></a>

```ts
function UpdateEntityFlagsBodyToJSONTyped(value?: null | UpdateEntityFlagsBody, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-344" id="parameters-344"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`UpdateEntityFlagsBody`](../../../api/management-sdk/globals.md#updateentityflagsbody)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-359" id="returns-359"></a>

`any`

***

### UpdateEntityFlagsResponseFromJSON() <a href="#updateentityflagsresponsefromjson" id="updateentityflagsresponsefromjson"></a>

```ts
function UpdateEntityFlagsResponseFromJSON(json: any): UpdateEntityFlagsResponse
```

#### Parameters <a href="#parameters-345" id="parameters-345"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-360" id="returns-360"></a>

[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)

***

### UpdateEntityFlagsResponseFromJSONTyped() <a href="#updateentityflagsresponsefromjsontyped" id="updateentityflagsresponsefromjsontyped"></a>

```ts
function UpdateEntityFlagsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEntityFlagsResponse
```

#### Parameters <a href="#parameters-346" id="parameters-346"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-361" id="returns-361"></a>

[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)

***

### UpdateEntityFlagsResponseToJSON() <a href="#updateentityflagsresponsetojson" id="updateentityflagsresponsetojson"></a>

```ts
function UpdateEntityFlagsResponseToJSON(json: any): UpdateEntityFlagsResponse
```

#### Parameters <a href="#parameters-347" id="parameters-347"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-362" id="returns-362"></a>

[`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)

***

### UpdateEntityFlagsResponseToJSONTyped() <a href="#updateentityflagsresponsetojsontyped" id="updateentityflagsresponsetojsontyped"></a>

```ts
function UpdateEntityFlagsResponseToJSONTyped(value?:
  | null
  | UpdateEntityFlagsResponse, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-348" id="parameters-348"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`UpdateEntityFlagsResponse`](../../../api/management-sdk/globals.md#updateentityflagsresponse)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-363" id="returns-363"></a>

`any`

***

### UpdateFlagRequestFromJSON() <a href="#updateflagrequestfromjson" id="updateflagrequestfromjson"></a>

```ts
function UpdateFlagRequestFromJSON(json: any): UpdateFlagRequest
```

#### Parameters <a href="#parameters-349" id="parameters-349"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-364" id="returns-364"></a>

[`UpdateFlagRequest`](../../../api/management-sdk/globals.md#updateflagrequest)

***

### UpdateFlagRequestFromJSONTyped() <a href="#updateflagrequestfromjsontyped" id="updateflagrequestfromjsontyped"></a>

```ts
function UpdateFlagRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFlagRequest
```

#### Parameters <a href="#parameters-350" id="parameters-350"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-365" id="returns-365"></a>

[`UpdateFlagRequest`](../../../api/management-sdk/globals.md#updateflagrequest)

***

### UpdateFlagRequestTargetingFromJSON() <a href="#updateflagrequesttargetingfromjson" id="updateflagrequesttargetingfromjson"></a>

```ts
function UpdateFlagRequestTargetingFromJSON(json: any): UpdateFlagRequestTargeting
```

#### Parameters <a href="#parameters-351" id="parameters-351"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-366" id="returns-366"></a>

[`UpdateFlagRequestTargeting`](../../../api/management-sdk/globals.md#updateflagrequesttargeting)

***

### UpdateFlagRequestTargetingFromJSONTyped() <a href="#updateflagrequesttargetingfromjsontyped" id="updateflagrequesttargetingfromjsontyped"></a>

```ts
function UpdateFlagRequestTargetingFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFlagRequestTargeting
```

#### Parameters <a href="#parameters-352" id="parameters-352"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-367" id="returns-367"></a>

[`UpdateFlagRequestTargeting`](../../../api/management-sdk/globals.md#updateflagrequesttargeting)

***

### UpdateFlagRequestTargetingToJSON() <a href="#updateflagrequesttargetingtojson" id="updateflagrequesttargetingtojson"></a>

```ts
function UpdateFlagRequestTargetingToJSON(json: any): UpdateFlagRequestTargeting
```

#### Parameters <a href="#parameters-353" id="parameters-353"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-368" id="returns-368"></a>

[`UpdateFlagRequestTargeting`](../../../api/management-sdk/globals.md#updateflagrequesttargeting)

***

### UpdateFlagRequestTargetingToJSONTyped() <a href="#updateflagrequesttargetingtojsontyped" id="updateflagrequesttargetingtojsontyped"></a>

```ts
function UpdateFlagRequestTargetingToJSONTyped(value?:
  | null
  | UpdateFlagRequestTargeting, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-354" id="parameters-354"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`UpdateFlagRequestTargeting`](../../../api/management-sdk/globals.md#updateflagrequesttargeting)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-369" id="returns-369"></a>

`any`

***

### UpdateFlagRequestToJSON() <a href="#updateflagrequesttojson" id="updateflagrequesttojson"></a>

```ts
function UpdateFlagRequestToJSON(json: any): UpdateFlagRequest
```

#### Parameters <a href="#parameters-355" id="parameters-355"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-370" id="returns-370"></a>

[`UpdateFlagRequest`](../../../api/management-sdk/globals.md#updateflagrequest)

***

### UpdateFlagRequestToJSONTyped() <a href="#updateflagrequesttojsontyped" id="updateflagrequesttojsontyped"></a>

```ts
function UpdateFlagRequestToJSONTyped(value?: null | UpdateFlagRequest, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-356" id="parameters-356"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`UpdateFlagRequest`](../../../api/management-sdk/globals.md#updateflagrequest)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-371" id="returns-371"></a>

`any`

***

### UpsertCompany200ResponseFromJSON() <a href="#upsertcompany200responsefromjson" id="upsertcompany200responsefromjson"></a>

```ts
function UpsertCompany200ResponseFromJSON(json: any): UpsertCompany200Response
```

#### Parameters <a href="#parameters-357" id="parameters-357"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-372" id="returns-372"></a>

[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)

***

### UpsertCompany200ResponseFromJSONTyped() <a href="#upsertcompany200responsefromjsontyped" id="upsertcompany200responsefromjsontyped"></a>

```ts
function UpsertCompany200ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpsertCompany200Response
```

#### Parameters <a href="#parameters-358" id="parameters-358"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-373" id="returns-373"></a>

[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)

***

### UpsertCompany200ResponseToJSON() <a href="#upsertcompany200responsetojson" id="upsertcompany200responsetojson"></a>

```ts
function UpsertCompany200ResponseToJSON(json: any): UpsertCompany200Response
```

#### Parameters <a href="#parameters-359" id="parameters-359"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-374" id="returns-374"></a>

[`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)

***

### UpsertCompany200ResponseToJSONTyped() <a href="#upsertcompany200responsetojsontyped" id="upsertcompany200responsetojsontyped"></a>

```ts
function UpsertCompany200ResponseToJSONTyped(value?:
  | null
  | UpsertCompany200Response, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-360" id="parameters-360"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

 \| `null` \| [`UpsertCompany200Response`](../../../api/management-sdk/globals.md#upsertcompany200response)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-375" id="returns-375"></a>

`any`

***

### UpsertCompanyRequestFromJSON() <a href="#upsertcompanyrequestfromjson" id="upsertcompanyrequestfromjson"></a>

```ts
function UpsertCompanyRequestFromJSON(json: any): UpsertCompanyRequest
```

#### Parameters <a href="#parameters-361" id="parameters-361"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-376" id="returns-376"></a>

[`UpsertCompanyRequest`](../../../api/management-sdk/globals.md#upsertcompanyrequest)

***

### UpsertCompanyRequestFromJSONTyped() <a href="#upsertcompanyrequestfromjsontyped" id="upsertcompanyrequestfromjsontyped"></a>

```ts
function UpsertCompanyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpsertCompanyRequest
```

#### Parameters <a href="#parameters-362" id="parameters-362"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-377" id="returns-377"></a>

[`UpsertCompanyRequest`](../../../api/management-sdk/globals.md#upsertcompanyrequest)

***

### UpsertCompanyRequestToJSON() <a href="#upsertcompanyrequesttojson" id="upsertcompanyrequesttojson"></a>

```ts
function UpsertCompanyRequestToJSON(json: any): UpsertCompanyRequest
```

#### Parameters <a href="#parameters-363" id="parameters-363"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-378" id="returns-378"></a>

[`UpsertCompanyRequest`](../../../api/management-sdk/globals.md#upsertcompanyrequest)

***

### UpsertCompanyRequestToJSONTyped() <a href="#upsertcompanyrequesttojsontyped" id="upsertcompanyrequesttojsontyped"></a>

```ts
function UpsertCompanyRequestToJSONTyped(value?: null | UpsertCompanyRequest, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-364" id="parameters-364"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`UpsertCompanyRequest`](../../../api/management-sdk/globals.md#upsertcompanyrequest)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-379" id="returns-379"></a>

`any`

***

### UpsertUser200ResponseFromJSON() <a href="#upsertuser200responsefromjson" id="upsertuser200responsefromjson"></a>

```ts
function UpsertUser200ResponseFromJSON(json: any): UpsertUser200Response
```

#### Parameters <a href="#parameters-365" id="parameters-365"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-380" id="returns-380"></a>

[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)

***

### UpsertUser200ResponseFromJSONTyped() <a href="#upsertuser200responsefromjsontyped" id="upsertuser200responsefromjsontyped"></a>

```ts
function UpsertUser200ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpsertUser200Response
```

#### Parameters <a href="#parameters-366" id="parameters-366"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-381" id="returns-381"></a>

[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)

***

### UpsertUser200ResponseToJSON() <a href="#upsertuser200responsetojson" id="upsertuser200responsetojson"></a>

```ts
function UpsertUser200ResponseToJSON(json: any): UpsertUser200Response
```

#### Parameters <a href="#parameters-367" id="parameters-367"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-382" id="returns-382"></a>

[`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)

***

### UpsertUser200ResponseToJSONTyped() <a href="#upsertuser200responsetojsontyped" id="upsertuser200responsetojsontyped"></a>

```ts
function UpsertUser200ResponseToJSONTyped(value?: null | UpsertUser200Response, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-368" id="parameters-368"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`UpsertUser200Response`](../../../api/management-sdk/globals.md#upsertuser200response)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-383" id="returns-383"></a>

`any`

***

### UpsertUserRequestFromJSON() <a href="#upsertuserrequestfromjson" id="upsertuserrequestfromjson"></a>

```ts
function UpsertUserRequestFromJSON(json: any): UpsertUserRequest
```

#### Parameters <a href="#parameters-369" id="parameters-369"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-384" id="returns-384"></a>

[`UpsertUserRequest`](../../../api/management-sdk/globals.md#upsertuserrequest)

***

### UpsertUserRequestFromJSONTyped() <a href="#upsertuserrequestfromjsontyped" id="upsertuserrequestfromjsontyped"></a>

```ts
function UpsertUserRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpsertUserRequest
```

#### Parameters <a href="#parameters-370" id="parameters-370"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`

</td>
<td>

`boolean`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-385" id="returns-385"></a>

[`UpsertUserRequest`](../../../api/management-sdk/globals.md#upsertuserrequest)

***

### UpsertUserRequestToJSON() <a href="#upsertuserrequesttojson" id="upsertuserrequesttojson"></a>

```ts
function UpsertUserRequestToJSON(json: any): UpsertUserRequest
```

#### Parameters <a href="#parameters-371" id="parameters-371"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`json`

</td>
<td>

`any`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-386" id="returns-386"></a>

[`UpsertUserRequest`](../../../api/management-sdk/globals.md#upsertuserrequest)

***

### UpsertUserRequestToJSONTyped() <a href="#upsertuserrequesttojsontyped" id="upsertuserrequesttojsontyped"></a>

```ts
function UpsertUserRequestToJSONTyped(value?: null | UpsertUserRequest, ignoreDiscriminator?: boolean): any
```

#### Parameters <a href="#parameters-372" id="parameters-372"></a>

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`value`?

</td>
<td>

`null` \| [`UpsertUserRequest`](../../../api/management-sdk/globals.md#upsertuserrequest)

</td>
<td>

`undefined`

</td>
</tr>
<tr>
<td>

`ignoreDiscriminator`?

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
</tr>
</tbody>
</table>

#### Returns <a href="#returns-387" id="returns-387"></a>

`any`
