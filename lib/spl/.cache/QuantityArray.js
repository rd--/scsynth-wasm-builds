_declareType_6(
  "QuantityArray",
  false,
  "QuantityArray",
  ["@Object", "@Store", "@Equal"],
  ["magnitudeArray", "unitOrUnitList"],
  "List",
);
_declareMethodList_3(["QuantityArray"], "QuantityArray", [[
  ["assertIsValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYudW5pdExpc3Quc2l6ZSA9IHNlbGYuY29sdW1uQ291bnQpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCdpbnZhbGlkIHBhcmFtZXRlcnMnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(
      _equalsSign_2(_size_1(_unitList_1(_self)), _columnCount_1(_self)),
      function () {
        return _self;
      },
      function () {
        return _error_2(_self, "invalid parameters");
      },
    );
  },
], [
  ["columnCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYWduaXR1ZGVBcnJheS5kaW1lbnNpb25zLmxhc3QKCX0=",
  function (_self) {
    return _last_1(_dimensions_1(_magnitudeArray_1(_self)));
  },
], [
  ["normalArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLm1hZ25pdHVkZUFycmF5OwoJCWxldCB1ID0gc2VsZi51bml0TGlzdDsKCQlsZXQgZCA9IG0uYXJyYXlEZXB0aDsKCQltLmF0TGV2ZWxDb2xsZWN0KGQgLSAxKSB7IDplYWNoIHwKCQkJZWFjaC53aXRoQ29sbGVjdCh1LCBRdWFudGl0eS8yKQoJCX0KCX0=",
  function (_self) {
    let _m = _magnitudeArray_1(_self);
    let _u = _unitList_1(_self);
    let _d = _arrayDepth_1(_m);
    return _atLevelCollect_3(_m, _hyphenMinus_2(_d, 1n), function (_each) {
      return _withCollect_3(_each, _u, _Quantity_2);
    });
  },
], [
  ["unitList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHUgPSBzZWxmLnVuaXRPclVuaXRMaXN0OwoJCXUuaXNMaXN0LmlmIHsKCQkJdQoJCX0gewoJCQlsZXQgZCA9IHNlbGYubWFnbml0dWRlQXJyYXkuZGltZW5zaW9uczsKCQkJTGlzdChkLmxhc3QsIHUpCgkJfQoJfQ==",
  function (_self) {
    let _u = _unitOrUnitList_1(_self);
    return _if_3(_isList_1(_u), function () {
      return _u;
    }, function () {
      let _d = _dimensions_1(_magnitudeArray_1(_self));
      return _List_2(_last_1(_d), _u);
    });
  },
]]);
_declareMethodList_3(["List"], "QuantityArray", [[
  ["QuantityArray"],
  ["magnitudeArray", "unitOrUnitList"],
  "eyA6bWFnbml0dWRlQXJyYXkgOnVuaXRPclVuaXRMaXN0IHwKCQl1bmNoZWNrZWRRdWFudGl0eUFycmF5KAoJCQltYWduaXR1ZGVBcnJheSwKCQkJdW5pdE9yVW5pdExpc3QKCQkpLmFzc2VydElzVmFsaWQKCX0=",
  function (_magnitudeArray, _unitOrUnitList) {
    return _assertIsValid_1(
      _uncheckedQuantityArray_2(_magnitudeArray, _unitOrUnitList),
    );
  },
]]);
