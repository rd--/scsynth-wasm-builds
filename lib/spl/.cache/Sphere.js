_declareType_6(
  "Sphere",
  false,
  "Sphere",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["center", "radius"],
  "List",
);
_declareMethodList_3(["Sphere"], "Sphere", [[
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFkaXVzLnNxdWFyZSAqIDQpLnBpCgl9",
  function (_self) {
    return _pi_1(_asterisk_2(_square_1(_radius_1(_self)), 4n));
  },
], [
  ["diameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYWRpdXMgKiAyCgl9",
  function (_self) {
    return _asterisk_2(_radius_1(_self), 2n);
  },
], [["dimension"], ["self"], "eyA6c2VsZiB8CgkJMgoJfQ==", function (_self) {
  return 2n;
}], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIuc2l6ZQoJfQ==",
  function (_self) {
    return _size_1(_center_1(_self));
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1NwaGVyZSAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYuY2VudGVyLCBhbk9iamVjdC5jZW50ZXIpICYgewoJCQkJYUZ1bmN0aW9uKHNlbGYucmFkaXVzLCBhbk9iamVjdC5yYWRpdXMpCgkJCX0KCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isSphere_1(_anObject), function () {
      return _ampersand_2(
        _aFunction_2(_center_1(_self), _center_1(_anObject)),
        function () {
          return _aFunction_2(_radius_1(_self), _radius_1(_anObject));
        },
      );
    });
  },
], [
  ["randomPoint"],
  ["self", "aRandom", "shape"],
  "eyA6c2VsZiA6YVJhbmRvbSA6c2hhcGUgfAoJCWxldCBjID0gc2VsZi5jZW50ZXI7CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlsZXQgdSA9IFVuaXRTcGhlcmUoKTsKCQl7CgkJCXUucmFuZG9tUG9pbnQoYVJhbmRvbSkgKiByICsgYwoJCX0gISBzaGFwZQoJfQ==",
  function (_self, _aRandom, _shape) {
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    let _u = _UnitSphere_0();
    return _exclamationMark_2(function () {
      return _plusSign_2(_asterisk_2(_randomPoint_2(_u, _aRandom), _r), _c);
    }, _shape);
  },
], [
  ["translateBy"],
  ["self", "factor"],
  "eyA6c2VsZiA6ZmFjdG9yIHwKCQlTcGhlcmUoc2VsZi5jZW50ZXIgKyBmYWN0b3IsIHNlbGYucmFkaXVzKQoJfQ==",
  function (_self, _factor) {
    return _Sphere_2(_plusSign_2(_center_1(_self), _factor), _radius_1(_self));
  },
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXJbMV0KCX0=",
  function (_self) {
    return _at_2(_center_1(_self), 1n);
  },
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXJbMl0KCX0=",
  function (_self) {
    return _at_2(_center_1(_self), 2n);
  },
], [
  ["z"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXJbM10KCX0=",
  function (_self) {
    return _at_2(_center_1(_self), 3n);
  },
]]);
_declareMethodList_3(["List"], "Sphere", [[
  ["Sphere"],
  ["center", "radius"],
  "eyA6Y2VudGVyIDpyYWRpdXMgfAoJCXVuY2hlY2tlZFNwaGVyZShjZW50ZXIsIHJhZGl1cykKCX0=",
  function (_center, _radius) {
    return _uncheckedSphere_2(_center, _radius);
  },
]]);
_declareType_6("UnitSphere", false, "Sphere", ["@Object"], [], null);
_declareMethodList_3(["UnitSphere"], "Sphere", [[
  ["randomPoint"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHgxID0gci5uZXh0UmFuZG9tRmxvYXQgKiAyIC0gMTsKCQlsZXQgeDIgPSByLm5leHRSYW5kb21GbG9hdCAqIDIgLSAxOwoJCWxldCBzdW0gPSAoeDEgKiB4MSkgKyAoeDIgKiB4Mik7CgkJKHN1bSA+PSAxKS5pZiB7CgkJCXNlbGYucmFuZG9tUG9pbnQocikKCQl9IHsKCQkJbGV0IHogPSAyICogKDEgLSBzdW0pLnNxcnQ7CgkJCVt4MSAqIHosIHgyICogeiwgMSAtICgyICogc3VtKV0KCQl9Cgl9",
  function (_self, _r) {
    let _x1 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
    let _x2 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
    let _sum = _plusSign_2(_asterisk_2(_x1, _x1), _asterisk_2(_x2, _x2));
    return _if_3(_greaterThanSignEqualsSign_2(_sum, 1n), function () {
      return _randomPoint_2(_self, _r);
    }, function () {
      let _z = _asterisk_2(2n, _sqrt_1(_hyphenMinus_2(1n, _sum)));
      return [
        _asterisk_2(_x1, _z),
        _asterisk_2(_x2, _z),
        _hyphenMinus_2(1n, _asterisk_2(2n, _sum)),
      ];
    });
  },
], [
  ["randomPoint"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCXsgc2VsZi5yYW5kb21Qb2ludChyKSB9ICEgc2hhcGUKCX0=",
  function (_self, _r, _shape) {
    return _exclamationMark_2(function () {
      return _randomPoint_2(_self, _r);
    }, _shape);
  },
]]);
_declareMethodList_3(["Void"], "Sphere", [[
  ["UnitSphere"],
  [],
  "ewoJCW5ld1VuaXRTcGhlcmUoKQoJfQ==",
  function () {
    return _newUnitSphere_0();
  },
]]);
