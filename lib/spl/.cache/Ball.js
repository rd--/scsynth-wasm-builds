_declareType_6("Ball", false, "Ball", ["@Object", "@Equal", "@Geometry"], [
  "center",
  "radius",
], "List");
_declareMethodList_3(["Ball"], "Ball", [[
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 3n;
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_center_1(_self));
  }, ["self"]),
], [
  ["randomPoint"],
  ["self", "aRandom", "shape"],
  "eyA6c2VsZiA6YVJhbmRvbSA6c2hhcGUgfAoJCWxldCBjID0gc2VsZi5jZW50ZXI7CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlsZXQgdSA9IFVuaXRCYWxsKCk7CgkJewoJCQl1LnJhbmRvbVBvaW50KGFSYW5kb20pICogciArIGMKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _aRandom, _shape) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    let _u = _UnitBall_0();
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_randomPoint_2(_u, _aRandom), _r), _c);
      }, []),
      _shape,
    );
  }, ["self", "aRandom", "shape"]),
], [
  ["volume"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFkaXVzLmN1YmUgKiA0IC8gMykucGkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pi_1(_solidus_2(_asterisk_2(_cube_1(_radius_1(_self)), 4n), 3n));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Ball", [[
  ["Ball"],
  ["center", "radius"],
  "eyA6Y2VudGVyIDpyYWRpdXMgfAoJCXVuY2hlY2tlZEJhbGwoY2VudGVyLCByYWRpdXMpCgl9",
  sl.annotateFunction(function (_center, _radius) {
    /* Statements */
    return _uncheckedBall_2(_center, _radius);
  }, ["center", "radius"]),
]]);
_declareType_6("UnitBall", false, "Ball", ["@Object"], [], null);
_declareMethodList_3(["UnitBall"], "Ball", [[
  ["randomPoint"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHgxID0gci5uZXh0UmFuZG9tRmxvYXQgKiAyIC0gMTsKCQlsZXQgeDIgPSByLm5leHRSYW5kb21GbG9hdCAqIDIgLSAxOwoJCWxldCB4MyA9IHIubmV4dFJhbmRvbUZsb2F0ICogMiAtIDE7CgkJKCh4MSAqIHgxKSArICh4MiAqIHgyKSArICh4MyAqIHgzKSA8PSAxKS5pZiB7CgkJCVt4MSB4MiB4M10KCQl9IHsKCQkJc2VsZi5yYW5kb21Qb2ludChyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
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
      sl.annotateFunction(function () {
        /* Statements */
        return [_x1, _x2, _x3];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _randomPoint_2(_self, _r);
      }, []),
    );
  }, ["self", "r"]),
], [
  ["randomPoint"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCXsgc2VsZi5yYW5kb21Qb2ludChyKSB9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _randomPoint_2(_self, _r);
      }, []),
      _shape,
    );
  }, ["self", "r", "shape"]),
]]);
_declareMethodList_3(["Void"], "Ball", [[
  ["UnitBall"],
  [],
  "ewoJCW5ld1VuaXRCYWxsKCkKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _newUnitBall_0();
  }, []),
]]);
