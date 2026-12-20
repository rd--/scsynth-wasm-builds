_declareType_6("Missing", false, "Missing", ["@Object", "@Store", "@Equal"], [
  "reasonMissing",
  "value",
], null);
_declareMethodList_3(["Missing"], "Missing", [[
  ["Float", "F"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlOYU4KCX0=",
  function (_unused) {
    return NaN;
  },
]]);
_declareMethodList_3(["String"], "Missing", [[
  ["Missing"],
  ["aString", "anObject"],
  "eyA6YVN0cmluZyA6YW5PYmplY3QgfAoJCW5ld01pc3NpbmcoKS5pbml0aWFsaXplU2xvdHMoYVN0cmluZywgYW5PYmplY3QpCgl9",
  function (_aString, _anObject) {
    return _initializeSlots_3(_newMissing_0(), _aString, _anObject);
  },
], [
  ["Missing"],
  ["self"],
  "eyA6c2VsZiB8CgkJTWlzc2luZyhzZWxmLCBuaWwpCgl9",
  function (_self) {
    return _Missing_2(_self, null);
  },
]]);
_declareMethodList_3(["@Collection"], "Missing", [[
  ["deepDeleteMissing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWxldGVNaXNzaW5nKEluZmluaXR5KQoJfQ==",
  function (_self) {
    return _deleteMissing_2(_self, Infinity);
  },
], [
  ["deleteMissing"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJKG4gPSAxKS5pZiB7CgkJCXNlbGYucmVqZWN0KGlzTWlzc2luZy8xKQoJCX0gewoJCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmlzQ29sbGVjdGlvbi5pZiB7CgkJCQkJZWFjaC5kZWxldGVNaXNzaW5nKG4gLSAxKQoJCQkJfSB7CgkJCQkJZWFjaAoJCQkJfQoJCQl9LnJlamVjdChpc01pc3NpbmcvMSkKCQl9Cgl9",
  function (_self, _n) {
    return _if_3(_equalsSign_2(_n, 1n), function () {
      return _reject_2(_self, _isMissing_1);
    }, function () {
      return _reject_2(
        _collect_2(_self, function (_each) {
          return _if_3(_isCollection_1(_each), function () {
            return _deleteMissing_2(_each, _hyphenMinus_2(_n, 1n));
          }, function () {
            return _each;
          });
        }),
        _isMissing_1,
      );
    });
  },
], [
  ["deleteMissing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWxldGVNaXNzaW5nKDEpCgl9",
  function (_self) {
    return _deleteMissing_2(_self, 1n);
  },
]]);
_declareMethodList_3(["Nil"], "Missing", [[
  ["isMissing"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["reasonMissing"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknVW5rbm93bicKCX0=",
  function (_unused) {
    return "Unknown";
  },
]]);
_declareMethodList_3(["Float"], "Missing", [[
  ["isMissing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05hTgoJfQ==",
  function (_self) {
    return _isNaN_1(_self);
  },
], [
  ["reasonMissing"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknTmFOJwoJfQ==",
  function (_unused) {
    return "NaN";
  },
]]);
