_declareType_6("Ball", false, "Ball", ["@Object", "@Equal", "@Geometry"], [
  "center",
  "radius",
], "List");
_declareMethodList_3(["Ball"], "Ball", [[
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMwoJfQ==",
  function (_self) {
    return 3n;
  },
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIuc2l6ZQoJfQ==",
  function (_self) {
    return _size_1(_center_1(_self));
  },
], [
  ["randomPoint"],
  ["self", "aRandom", "shape"],
  "eyA6c2VsZiA6YVJhbmRvbSA6c2hhcGUgfAoJCWxldCBjID0gc2VsZi5jZW50ZXI7CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlsZXQgdSA9IFVuaXRCYWxsKCk7CgkJewoJCQl1LnJhbmRvbVBvaW50KGFSYW5kb20pICogciArIGMKCQl9ICEgc2hhcGUKCX0=",
  function (_self, _aRandom, _shape) {
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    let _u = _UnitBall_0();
    return _exclamationMark_2(function () {
      return _plusSign_2(_asterisk_2(_randomPoint_2(_u, _aRandom), _r), _c);
    }, _shape);
  },
], [
  ["volume"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFkaXVzLmN1YmUgKiA0IC8gMykucGkKCX0=",
  function (_self) {
    return _pi_1(_solidus_2(_asterisk_2(_cube_1(_radius_1(_self)), 4n), 3n));
  },
]]);
_declareMethodList_3(["List"], "Ball", [[
  ["Ball"],
  ["center", "radius"],
  "eyA6Y2VudGVyIDpyYWRpdXMgfAoJCXVuY2hlY2tlZEJhbGwoY2VudGVyLCByYWRpdXMpCgl9",
  function (_center, _radius) {
    return _uncheckedBall_2(_center, _radius);
  },
]]);
_declareType_6("UnitBall", false, "Ball", ["@Object"], [], null);
_declareMethodList_3(["UnitBall"], "Ball", [[
  ["randomPoint"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHgxID0gci5uZXh0UmFuZG9tRmxvYXQgKiAyIC0gMTsKCQlsZXQgeDIgPSByLm5leHRSYW5kb21GbG9hdCAqIDIgLSAxOwoJCWxldCB4MyA9IHIubmV4dFJhbmRvbUZsb2F0ICogMiAtIDE7CgkJKCh4MSAqIHgxKSArICh4MiAqIHgyKSArICh4MyAqIHgzKSA8PSAxKS5pZiB7CgkJCVt4MSB4MiB4M10KCQl9IHsKCQkJc2VsZi5yYW5kb21Qb2ludChyKQoJCX0KCX0=",
  function (_self, _r) {
    let _x1 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
    let _x2 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
    let _x3 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
    return _if_3(
      _lessThanSignEqualsSign_2(
        _plusSign_2(
          _plusSign_2(_asterisk_2(_x1, _x1), _asterisk_2(_x2, _x2)),
          _asterisk_2(_x3, _x3),
        ),
        1n,
      ),
      function () {
        return [_x1, _x2, _x3];
      },
      function () {
        return _randomPoint_2(_self, _r);
      },
    );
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
_declareMethodList_3(["Void"], "Ball", [[
  ["UnitBall"],
  [],
  "ewoJCW5ld1VuaXRCYWxsKCkKCX0=",
  function () {
    return _newUnitBall_0();
  },
]]);
