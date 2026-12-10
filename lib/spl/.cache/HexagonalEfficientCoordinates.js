_declareType_6(
  "HexagonalEfficientCoordinates",
  false,
  "HexagonalEfficientCoordinates",
  ["@Object", "@Equal"],
  ["coordinates"],
  "List",
);
_declareMethodList_3(
  ["HexagonalEfficientCoordinates"],
  "HexagonalEfficientCoordinates",
  [[
    ["CartesianCoordinates"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZgoJCS5jb29yZGluYXRlcwoJCS5mcm9tSGV4YWdvbmFsRWZmaWNpZW50Q29vcmRpbmF0ZXMKCQkuQ2FydGVzaWFuQ29vcmRpbmF0ZXMKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _CartesianCoordinates_1(
        _fromHexagonalEfficientCoordinates_1(_coordinates_1(_self)),
      );
    }, ["self"]),
  ], [
    ["nearestNeighbours"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IFthLCBjLCByXSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJWwoJCQlbYSwgciwgYyArIDFdLAoJCQlbMSAtIGEsIHIgLSAoMSAtIGEpLCBjICsgYV0sCgkJCVsxIC0gYSwgciAtICgxIC0gYSksIGMgLSAoMSAtIGEpXSwKCQkJW2EsIHIsIGMgLSAxXSwKCQkJWzEgLSBhLCByICsgYSwgYyAtICgxIC0gYSldLAoJCQlbMSAtIGEsIHIgKyBhLCBjICsgYV0KCQldLmNvbGxlY3QoSGV4YWdvbmFsRWZmaWNpZW50Q29vcmRpbmF0ZXMvMSkKCX0=",
    sl.annotateFunction(function (_self) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
      let _a = _at_2(__SplVar1, 1n);
      let _c = _at_2(__SplVar1, 2n);
      let _r = _at_2(__SplVar1, 3n);
      return _collect_2([
        [_a, _r, _plusSign_2(_c, 1n)],
        [
          _hyphenMinus_2(1n, _a),
          _hyphenMinus_2(_r, _hyphenMinus_2(1n, _a)),
          _plusSign_2(_c, _a),
        ],
        [
          _hyphenMinus_2(1n, _a),
          _hyphenMinus_2(_r, _hyphenMinus_2(1n, _a)),
          _hyphenMinus_2(_c, _hyphenMinus_2(1n, _a)),
        ],
        [_a, _r, _hyphenMinus_2(_c, 1n)],
        [
          _hyphenMinus_2(1n, _a),
          _plusSign_2(_r, _a),
          _hyphenMinus_2(_c, _hyphenMinus_2(1n, _a)),
        ],
        [_hyphenMinus_2(1n, _a), _plusSign_2(_r, _a), _plusSign_2(_c, _a)],
      ], _HexagonalEfficientCoordinates_1);
    }, ["self"]),
  ], [
    ["negate", "hyphenMinus"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IFthLCByLCBjXSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJSGV4YWdvbmFsRWZmaWNpZW50Q29vcmRpbmF0ZXMoCgkJCWEsCgkJCTAgLSByIC0gYSwKCQkJMCAtIGMgLSBhCgkJKQoJfQ==",
    sl.annotateFunction(function (_self) {
      /* Statements */
      let __SplVar2 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
      let _a = _at_2(__SplVar2, 1n);
      let _r = _at_2(__SplVar2, 2n);
      let _c = _at_2(__SplVar2, 3n);
      return _HexagonalEfficientCoordinates_3(
        _a,
        _hyphenMinus_2(_hyphenMinus_2(0n, _r), _a),
        _hyphenMinus_2(_hyphenMinus_2(0n, _c), _a),
      );
    }, ["self"]),
  ], [
    ["plus", "plusSign"],
    ["self", "operand"],
    "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFthMSwgcjEsIGMxXSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJbGV0IFthMiwgcjIsIGMyXSA9IG9wZXJhbmQuY29vcmRpbmF0ZXM7CgkJSGV4YWdvbmFsRWZmaWNpZW50Q29vcmRpbmF0ZXMoCgkJCWExLmJpdFhvcihhMiksCgkJCXIxICsgcjIgKyBhMS5iaXRBbmQoYTIpLAoJCQljMSArIGMyICsgYTEuYml0QW5kKGEyKQoJCSkKCX0=",
    sl.annotateFunction(function (_self, _operand) {
      /* Statements */
      let __SplVar3 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
      let _a1 = _at_2(__SplVar3, 1n);
      let _r1 = _at_2(__SplVar3, 2n);
      let _c1 = _at_2(__SplVar3, 3n);
      let __SplVar4 = _assertIsOfSize_2(_coordinates_1(_operand), 3n);
      let _a2 = _at_2(__SplVar4, 1n);
      let _r2 = _at_2(__SplVar4, 2n);
      let _c2 = _at_2(__SplVar4, 3n);
      return _HexagonalEfficientCoordinates_3(
        _bitXor_2(_a1, _a2),
        _plusSign_2(_plusSign_2(_r1, _r2), _bitAnd_2(_a1, _a2)),
        _plusSign_2(_plusSign_2(_c1, _c2), _bitAnd_2(_a1, _a2)),
      );
    }, ["self", "operand"]),
  ], [
    ["subtract", "hyphenMinus"],
    ["self", "operand"],
    "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZiArIG9wZXJhbmQubmVnYXRlCgl9",
    sl.annotateFunction(function (_self, _operand) {
      /* Statements */
      return _plusSign_2(_self, _negate_1(_operand));
    }, ["self", "operand"]),
  ], [
    ["times", "asterisk"],
    ["self", "operand"],
    "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5vcGVyYW5kLmlzTm9uTmVnYXRpdmVJbnRlZ2VyLmlmIHsKCQkJbGV0IFthLCByLCBjXSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJCWxldCB6ID0gYSAqIChvcGVyYW5kIC8gMikuZmxvb3I7CgkJCUhleGFnb25hbEVmZmljaWVudENvb3JkaW5hdGVzKAoJCQkJKGEgKiBvcGVyYW5kKSAlIDIsCgkJCQkociAqIG9wZXJhbmQpICsgeiwKCQkJCShjICogb3BlcmFuZCkgKyB6CgkJCSkKCQl9IHsKCQkJc2VsZi5uZWdhdGUgKiBvcGVyYW5kLmFicwoJCX0KCgl9",
    sl.annotateFunction(function (_self, _operand) {
      /* Statements */
      return _if_3(
        _isNonNegativeInteger_1(_operand_1(_self)),
        sl.annotateFunction(function () {
          /* Statements */
          let __SplVar5 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
          let _a = _at_2(__SplVar5, 1n);
          let _r = _at_2(__SplVar5, 2n);
          let _c = _at_2(__SplVar5, 3n);
          let _z = _asterisk_2(_a, _floor_1(_solidus_2(_operand, 2n)));
          return _HexagonalEfficientCoordinates_3(
            _percentSign_2(_asterisk_2(_a, _operand), 2n),
            _plusSign_2(_asterisk_2(_r, _operand), _z),
            _plusSign_2(_asterisk_2(_c, _operand), _z),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_negate_1(_self), _abs_1(_operand));
        }, []),
      );
    }, ["self", "operand"]),
  ]],
);
_declareMethodList_3(["List"], "HexagonalEfficientCoordinates", [[
  ["HexagonalEfficientCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCByLCBjXSA9IHNlbGY7CgkJdW5jaGVja2VkSGV4YWdvbmFsRWZmaWNpZW50Q29vcmRpbmF0ZXMoW2EsIHIsIGNdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar6, 1n);
    let _r = _at_2(__SplVar6, 2n);
    let _c = _at_2(__SplVar6, 3n);
    return _uncheckedHexagonalEfficientCoordinates_1([_a, _r, _c]);
  }, ["self"]),
], [
  ["fromHexagonalEfficientCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCByLCBjXSA9IHNlbGY7CgkJWwoJCQkoYSAvIDIpICsgYywKCQkJMy5zcXJ0ICogKChhIC8gMikgKyByKQoJCV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar7, 1n);
    let _r = _at_2(__SplVar7, 2n);
    let _c = _at_2(__SplVar7, 3n);
    return [
      _plusSign_2(_solidus_2(_a, 2n), _c),
      _asterisk_2(_sqrt_1(3n), _plusSign_2(_solidus_2(_a, 2n), _r)),
    ];
  }, ["self"]),
]]);
