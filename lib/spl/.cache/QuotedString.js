/*  Requires: String  */

_declareType_6(
  "DoubleQuotedString",
  false,
  "QuotedString",
  ["@Object", "@Store", "@Equal"],
  ["unquotedString"],
  "String",
);
_declareMethodList_3(["DoubleQuotedString"], "QuotedString", [[
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyIlIicuZm9ybWF0KFtzZWxmLnVucXVvdGVkU3RyaW5nXSkKCX0=",
  function (_self) {
    return _format_2('"%"', [_unquotedString_1(_self)]);
  },
]]);
_declareMethodList_3(["String"], "QuotedString", [[
  ["DoubleQuotedString"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkRG91YmxlUXVvdGVkU3RyaW5nKHNlbGYpCgl9",
  function (_self) {
    return _uncheckedDoubleQuotedString_1(_self);
  },
]]);
