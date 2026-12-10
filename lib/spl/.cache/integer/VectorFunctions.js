_declareMethodList_3(["List"], "VectorFunctions", [[
  ["cross"],
  ["u"],
  "eyA6dSB8CgkJbGV0IFt4LCB5XSA9IHU7CgkJW3kuLSwgeF0KCX0=",
  sl.annotateFunction(function (_u) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_u, 2n);
    let _x = _at_2(__SplVar1, 1n);
    let _y = _at_2(__SplVar1, 2n);
    return [_hyphenMinus_1(_y), _x];
  }, ["u"]),
], [
  ["cross"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IGsgPSB1LnNpemU7CgkJKGsgPSAyKS5pZiB7CgkJCWxldCBbdXgsIHV5XSA9IHU7CgkJCWxldCBbdngsIHZ5XSA9IHY7CgkJCSh1eCAqIHZ5KSAtICh1eSAqIHZ4KQoJCX0gewoJCQlsZXQgW3V4LCB1eSwgdXpdID0gdTsKCQkJbGV0IFt2eCwgdnksIHZ6XSA9IHY7CgkJCVsKCQkJCSh1eSAqIHZ6KSAtICh1eiAqIHZ5KSwKCQkJCSh1eiAqIHZ4KSAtICh1eCAqIHZ6KSwKCQkJCSh1eCAqIHZ5KSAtICh1eSAqIHZ4KQoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _k = _size_1(_u);
    return _if_3(
      _equalsSign_2(_k, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_u, 2n);
        let _ux = _at_2(__SplVar2, 1n);
        let _uy = _at_2(__SplVar2, 2n);
        let __SplVar3 = _assertIsOfSize_2(_v, 2n);
        let _vx = _at_2(__SplVar3, 1n);
        let _vy = _at_2(__SplVar3, 2n);
        return _hyphenMinus_2(_asterisk_2(_ux, _vy), _asterisk_2(_uy, _vx));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar4 = _assertIsOfSize_2(_u, 3n);
        let _ux = _at_2(__SplVar4, 1n);
        let _uy = _at_2(__SplVar4, 2n);
        let _uz = _at_2(__SplVar4, 3n);
        let __SplVar5 = _assertIsOfSize_2(_v, 3n);
        let _vx = _at_2(__SplVar5, 1n);
        let _vy = _at_2(__SplVar5, 2n);
        let _vz = _at_2(__SplVar5, 3n);
        return [
          _hyphenMinus_2(_asterisk_2(_uy, _vz), _asterisk_2(_uz, _vy)),
          _hyphenMinus_2(_asterisk_2(_uz, _vx), _asterisk_2(_ux, _vz)),
          _hyphenMinus_2(_asterisk_2(_ux, _vy), _asterisk_2(_uy, _vx)),
        ];
      }, []),
    );
  }, ["u", "v"]),
], [
  ["crossedMultiply"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYud2l0aENvbGxlY3RDcm9zc2VkKGFMaXN0LCAqKQoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _withCollectCrossed_3(_self, _aList, _asterisk_2);
  }, ["self", "aList"]),
], [
  ["scalarTripleProduct"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJYS5kb3QoYi5jcm9zcyhjKSkKCX0=",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _dot_2(_a, _cross_2(_b, _c));
  }, ["a", "b", "c"]),
], [
  ["vectorTripleProduct"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJYS5jcm9zcyhiLmNyb3NzKGMpKQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _cross_2(_a, _cross_2(_b, _c));
  }, ["a", "b", "c"]),
]]);
