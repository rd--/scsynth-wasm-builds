_declareTrait_2("@Json", "Json");
_declareMethodList_3(["@Json"], "Json", [[
  ["encodeJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2VuY29kZUpzb24nKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "encodeJson");
  },
], [["isJson"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["uncheckedEncodeJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBKU09OLnN0cmluZ2lmeSgKCQkJcDEsCgkJCWZ1bmN0aW9uKF9rZXksIHZhbHVlKSB7CgkJCQlpZiAoc2wuaXNKc0ludGVnZXIodmFsdWUpKSB7CgkJCQkJcmV0dXJuIEpTT04ucmF3SlNPTih2YWx1ZS50b1N0cmluZygpKQoJCQkJfTsKCQkJCWlmIChzbC5pc0pzU21hbGxJbnRlZ2VyKHZhbHVlKSkgewoJCQkJCXJldHVybiBKU09OLnJhd0pTT04odmFsdWUudG9TdHJpbmcoKSArICcuMCcpCgkJCQl9OwoJCQkJcmV0dXJuIHZhbHVlOwoJCQl9CgkJKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return JSON.stringify(
      p1,
      function (_key, value) {
        if (sl.isJsInteger(value)) {
          return JSON.rawJSON(value.toString());
        }
        if (sl.isJsSmallInteger(value)) {
          return JSON.rawJSON(value.toString() + ".0");
        }
        return value;
      },
    );
  },
], [
  ["uncheckedEncodeJson"],
  ["self", "replacer", "space"],
  "eyA6c2VsZiA6cmVwbGFjZXIgOnNwYWNlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfcmVwbGFjZXI7CgkJY29uc3QgcDMgPSBfc3BhY2U7CgkJcmV0dXJuIEpTT04uc3RyaW5naWZ5KHAxLCBwMiwgcDMpOwoJCT4KCX0=",
  function (_self, _replacer, _space) {
    const p1 = _self;
    const p2 = _replacer;
    const p3 = _space;
    return JSON.stringify(p1, p2, p3);
  },
]]);
