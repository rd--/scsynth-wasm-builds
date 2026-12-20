/*  Requires: List Record  */

_declareType_6(
  "Map",
  true,
  "Map",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Add",
    "@Remove",
    "@Dictionary",
  ],
  [],
  null,
);
_declareMethodList_3(["Map"], "Map", [[
  ["Map", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [["comparator"], ["self"], "eyA6c2VsZiB8CgkJPT0KCX0=", function (_self) {
  return _equalsSignEqualsSign_2;
}], [
  ["integerKeyPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IEludGVnZXIgOnZhbHVlIHwKCQlzZWxmLnVuY2hlY2tlZFB1dCEoa2V5LCB2YWx1ZSkKCX0=",
  function (_self, _key, _value) {
    _key = _Integer_1(_key);
    return _uncheckedPutInPlace_3(_self, _key, _value);
  },
], [
  ["integerKeys"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1hcCkgLT4gSW50ZWdlcltdICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQXJyYXkuZnJvbShwMS5rZXlzKCkpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Array.from(p1.keys());
  },
], [
  ["integerKeysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CS8qIChNYXAsIEZ1bmN0aW9uKSAtPiBOaWwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FGdW5jdGlvbl8yOwoJCWNvbnN0IGYgPSAodmFsdWUsIGtleSwgX3VudXNlZE1hcCkgPT4gcDIoa2V5LCB2YWx1ZSk7CgkJcDEuZm9yRWFjaChmKTsKCQk+CgkJbmlsCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );
    const p1 = _self;
    const p2 = _aFunction_2;
    const f = (value, key, _unusedMap) => p2(key, value);
    p1.forEach(f);
    return null;
  },
], [
  ["keys", "indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBBcnJheS5mcm9tKHAxLmtleXMoKSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Array.from(p1.keys());
  },
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMjsKCQljb25zdCBmID0gKHZhbHVlLCBrZXksIF91bnVzZWRNYXApID0+IHAyKGtleSwgdmFsdWUpOwoJCXAxLmZvckVhY2goZik7CgkJPgoJCW5pbAoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );
    const p1 = _self;
    const p2 = _aFunction_2;
    const f = (value, key, _unusedMap) => p2(key, value);
    p1.forEach(f);
    return null;
  },
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJc2VsZi51bmNoZWNrZWRQdXQhKGtleSwgdmFsdWUpCgl9",
  function (_self, _key, _value) {
    return _uncheckedPutInPlace_3(_self, _key, _value);
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLmNsZWFyKCk7CgkJPgoJCW5pbAoJfQ==",
  function (_self) {
    const p1 = _self;
    p1.clear();
    return null;
  },
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IE1hcCgpOwoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQlhbnN3ZXIuYWRkISh2YWx1ZSAtPiBrZXkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _Map_0();
    _keysAndValuesDo_2(_self, function (_key, _value) {
      return _addInPlace_2(
        _answer,
        _hyphenMinusGreaterThanSign_2(_value, _key),
      );
    });
    return _answer;
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1hcCkgLT4gTWFwICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gbmV3IE1hcChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return new Map(p1);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1hcCkgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChwMS5zaXplKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.size);
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlNYXAvMC5lbXB0eVNwZWNpZXMKCX0=",
  function (_unused) {
    return _emptySpecies_1(_Map_0);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ01hcCglKScuZm9ybWF0KFtzZWxmLmtleXNBbmRWYWx1ZXMuc3RvcmVTdHJpbmddKQoJfQ==",
  function (_self) {
    return _format_2("Map(%)", [_storeString_1(_keysAndValues_1(_self))]);
  },
], [
  ["storeStringLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwoJ1s6XScsICdbJywgJ10nLCBzdG9yZVN0cmluZy8xLCAnOiAnLCBzdG9yZVN0cmluZy8xKQoJfQ==",
  function (_self) {
    return _storeStringLiteral_7(
      _self,
      "[:]",
      "[",
      "]",
      _storeString_1,
      ": ",
      _storeString_1,
    );
  },
], [
  ["stringKeyPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IFN0cmluZyA6dmFsdWUgfAoJCXNlbGYudW5jaGVja2VkUHV0IShrZXksIHZhbHVlKQoJfQ==",
  function (_self, _key, _value) {
    _key = _String_1(_key);
    return _uncheckedPutInPlace_3(_self, _key, _value);
  },
], [
  ["stringKeys"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1hcCkgLT4gU3RyaW5nW10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBBcnJheS5mcm9tKHAxLmtleXMoKSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Array.from(p1.keys());
  },
], [
  ["stringKeysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMjsKCQljb25zdCBmID0gKHZhbHVlLCBrZXksIF91bnVzZWRNYXApID0+IHAyKGtleSwgdmFsdWUpOwoJCXAxLmZvckVhY2goZik7CgkJPgoJCW5pbAoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );
    const p1 = _self;
    const p2 = _aFunction_2;
    const f = (value, key, _unusedMap) => p2(key, value);
    p1.forEach(f);
    return null;
  },
], [
  ["uncheckedMapToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjb3JkKHNlbGYua2V5c0FuZFZhbHVlcykKCX0=",
  function (_self) {
    return _Record_1(_keysAndValues_1(_self));
  },
], [
  ["uncheckedPutInPlace"],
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
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1hcCkgLT4gTGlzdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEFycmF5LmZyb20ocDEudmFsdWVzKCkpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Array.from(p1.values());
  },
]]);
_declareMethodList_3(["List"], "Map", [[
  ["Map", "listToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJTWFwKCkKCQl9IHsKCQkJc2VsZi5hbnlPbmUuaXNBc3NvY2lhdGlvbi5pZiB7CgkJCQlzZWxmLmFzc29jaWF0aW9uTGlzdFRvTWFwCgkJCX0gewoJCQkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCQkJc2VsZi5tYXRyaXhUb01hcAoJCQkJfSB7CgkJCQkJc2VsZi5lcnJvcignTWFwOiBpbnZhbGlkIGxpc3QnKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return _Map_0();
    }, function () {
      return _if_3(_isAssociation_1(_anyOne_1(_self)), function () {
        return _associationListToMap_1(_self);
      }, function () {
        return _if_3(_isMatrix_1(_self), function () {
          return _matrixToMap_1(_self);
        }, function () {
          return _error_2(_self, "Map: invalid list");
        });
      });
    });
  },
], [
  ["associationListToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Fzc29jaWF0aW9uTGlzdC5pZiB7CgkJCXNlbGYuY29sbGVjdCgKCQkJCWtleUFuZFZhbHVlLzEKCQkJKS5tYXRyaXhUb01hcAoJCX0gewoJCQlzZWxmLmVycm9yKCdMaXN0Pj5hc3NvY2lhdGlvbkxpc3RUb01hcCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isAssociationList_1(_self), function () {
      return _matrixToMap_1(_collect_2(_self, _keyAndValue_1));
    }, function () {
      return _error_2(_self, "List>>associationListToMap");
    });
  },
], [
  ["matrixToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCBtXSA9IHNlbGYuZGltZW5zaW9uczsKCQkobSA9IDIpLmlmIHsKCQkJc2VsZi5hbGxUcnVlIHsgOmVhY2ggfAoJCQkJZWFjaFsxXS5pc0ltbWVkaWF0ZQoJCQl9OwoJCQlzZWxmLnVuY2hlY2tlZE1hdHJpeFRvTWFwCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+Pm1hdHJpeFRvTWFwJykKCQl9Cgl9",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_dimensions_1(_self), 2n);
    let __SplUnused2 = _at_2(__SplVar1, 1n);
    let _m = _at_2(__SplVar1, 2n);
    return _if_3(_equalsSign_2(_m, 2n), function () {
      _allTrue_2(_self, function (_each) {
        return _isImmediate_1(_at_2(_each, 1n));
      });
      return _uncheckedMatrixToMap_1(_self);
    }, function () {
      return _error_2(_self, "List>>matrixToMap");
    });
  },
], [
  ["substitutionSystem"],
  ["self", "initialCondition", "anInteger"],
  "eyA6c2VsZiA6aW5pdGlhbENvbmRpdGlvbiA6YW5JbnRlZ2VyIHwKCQlNYXAoc2VsZikuc3Vic3RpdHV0aW9uU3lzdGVtKGluaXRpYWxDb25kaXRpb24sIGFuSW50ZWdlcikKCX0=",
  function (_self, _initialCondition, _anInteger) {
    return _substitutionSystem_3(_Map_1(_self), _initialCondition, _anInteger);
  },
], [
  ["uncheckedMatrixToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1hdHJpeCkgLT4gTWFwICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gbmV3IE1hcChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return new Map(p1);
  },
]]);
_declareMethodList_3(["Void"], "Map", [[
  ["Map"],
  [],
  "ewoJCTxwcmltaXRpdmU6CS8qICgpIC0+IE1hcCAqLwoJCXJldHVybiBuZXcgTWFwKCk7CgkJPgoJfQ==",
  function () {
    return new Map();
  },
]]);
_declareMethodList_3(["Record"], "Map", [[
  ["Map", "recordToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJTWFwKHNlbGYua2V5c0FuZFZhbHVlcykKCX0=",
  function (_self) {
    return _Map_1(_keysAndValues_1(_self));
  },
]]);
