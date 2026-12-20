_declareTrait_2("@UrlQueryParameters", "UrlQueryParameters");
_declareMethodList_3(["@UrlQueryParameters"], "UrlQueryParameters", [[
  ["UrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ1VybFF1ZXJ5UGFyYW1ldGVycycpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "UrlQueryParameters");
  },
]]);
_declareType_6(
  "URLSearchParams",
  true,
  "UrlQueryParameters",
  ["@Object", "@Do", "@UrlQueryParameters"],
  [],
  null,
);
_declareMethodList_3(["URLSearchParams"], "UrlQueryParameters", [[
  ["UrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["addInPlace"],
  ["self", "anAssociation"],
  "eyA6c2VsZiA6YW5Bc3NvY2lhdGlvbiB8CgkJc2VsZi51bmNoZWNrZWRBcHBlbmQoCgkJCWFuQXNzb2NpYXRpb24ua2V5LAoJCQlhbkFzc29jaWF0aW9uLnZhbHVlCgkJKQoJfQ==",
  function (_self, _anAssociation) {
    return _uncheckedAppend_3(
      _self,
      _key_1(_anAssociation),
      _value_1(_anAssociation),
    );
  },
], [
  ["associations"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQlhbnN3ZXIuYWRkIShrZXkgLT4gdmFsdWUpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = [];
    _keysAndValuesDo_2(_self, function (_key, _value) {
      return _addInPlace_2(
        _answer,
        _hyphenMinusGreaterThanSign_2(_key, _value),
      );
    });
    return _answer;
  },
], [
  ["at"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiAoVXJsUXVlcnlQYXJhbWV0ZXJzLCBTdHJpbmcpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMS5nZXQocDIpOwoJCT4KCX0=",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.get(p2);
  },
], [
  ["atAllEntries"],
  ["self", "keyList"],
  "eyA6c2VsZiA6a2V5TGlzdCB8CgkJPHByaW1pdGl2ZToJLyogKFVybFF1ZXJ5UGFyYW1ldGVycywgU3RyaW5nW10pIC0+IFN0cmluZ1tdICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9rZXlMaXN0OwoJCXJldHVybiBwMS5nZXRBbGwocDIpOwoJCT4KCX0=",
  function (_self, _keyList) {
    const p1 = _self;
    const p2 = _keyList;
    return p1.getAll(p2);
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOnVudXNlZEtleSA6dmFsdWUgfAoJCQlhRnVuY3Rpb24odmFsdWUpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _keysAndValuesDo_2(_self, function (_unusedKey, _value) {
      return _aFunction_1(_value);
    });
  },
], [
  ["includes"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiAoVXJsUXVlcnlQYXJhbWV0ZXJzLCBTdHJpbmcpIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQlyZXR1cm4gcDEuaGFzKHAyKTsKCQk+Cgl9",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.has(p2);
  },
], [
  ["indices", "keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybFF1ZXJ5UGFyYW1ldGVycykgLT4gU3RyaW5nW10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHIgPSBbXTsKCQlmb3IoY29uc3Qga2V5IG9mIHAxLmtleXMoKSkgewoJCQlyLnB1c2goa2V5KTsKCQl9CgkJcmV0dXJuIHI7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    const r = [];
    for (const key of p1.keys()) {
      r.push(key);
    }
    return r;
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzVXJsUXVlcnlQYXJhbWV0ZXJzICYgewoJCQlpc0VxdWFsT24oc2VsZiwgYW5PYmplY3QsIHF1ZXJ5U3RyaW5nLzEpCgkJfQoJfQ==",
  function (_self, _anObject) {
    return _ampersand_2(_isUrlQueryParameters_1(_anObject), function () {
      return _isEqualOn_3(_self, _anObject, _queryString_1);
    });
  },
], [
  ["isUrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  function (_self) {
    return true;
  },
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CS8qIChVcmxRdWVyeVBhcmFtZXRlcnMsIEZ1bmN0aW9uKSAtPiBOaWwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FGdW5jdGlvbl8yOwoJCXAxLmZvckVhY2goKHZhbHVlLCBrZXksIF9teXNlbGYpID0+IHAyKGtleSwgdmFsdWUpKTsKCQk+CgkJbmlsCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );
    const p1 = _self;
    const p2 = _aFunction_2;
    p1.forEach((value, key, _myself) => p2(key, value));
    return null;
  },
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQljb25zdCBwMyA9IF92YWx1ZTsKCQlwMS5zZXQocDIsIHAzKTsKCQk+CgkJdmFsdWUKCX0=",
  function (_self, _key, _value) {
    const p1 = _self;
    const p2 = _key;
    const p3 = _value;
    p1.set(p2, p3);
    return _value;
  },
], [
  ["queryString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybFF1ZXJ5UGFyYW1ldGVycykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudG9TdHJpbmcoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.toString();
  },
], [
  ["removeKeyInPlace"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXAxLmRlbGV0ZShwMik7CgkJPgoJCW5pbAoJfQ==",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    p1.delete(p2);
    return null;
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybFF1ZXJ5UGFyYW1ldGVycykgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChwMS5zaXplKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.size);
  },
], [
  ["sortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLnNvcnQoKTsKCQk+CgkJbmlsCgl9",
  function (_self) {
    const p1 = _self;
    p1.sort();
    return null;
  },
], [
  ["uncheckedAppend"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQljb25zdCBwMyA9IF92YWx1ZTsKCQlwMS5hcHBlbmQocDIsIHAzKTsKCQk+CgkJdmFsdWUKCX0=",
  function (_self, _key, _value) {
    const p1 = _self;
    const p2 = _key;
    const p3 = _value;
    p1.append(p2, p3);
    return _value;
  },
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybFF1ZXJ5UGFyYW1ldGVycykgLT4gU3RyaW5nW10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHIgPSBbXTsKCQlmb3IoY29uc3QgdmFsdWUgb2YgcDEudmFsdWVzKCkpIHsKCQkJci5wdXNoKHZhbHVlKTsKCQl9CgkJcmV0dXJuIHI7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    const r = [];
    for (const value of p1.values()) {
      r.push(value);
    }
    return r;
  },
]]);
_declareMethodList_3(["@Object"], "UrlQueryParameters", [[
  ["isUrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
]]);
_declareMethodList_3(["String"], "UrlQueryParameters", [[
  ["UrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVSTFNlYXJjaFBhcmFtcyhfc2VsZik7CgkJPgoJfQ==",
  function (_self) {
    return new URLSearchParams(_self);
  },
]]);
_declareMethodList_3(["Record"], "UrlQueryParameters", [[
  ["UrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVSTFNlYXJjaFBhcmFtcyhfc2VsZik7CgkJPgoJfQ==",
  function (_self) {
    return new URLSearchParams(_self);
  },
]]);
