_declareType_6("ChordDiagram", false, "ChordDiagram", ["@Object", "@Store"], [
  "lengthVector",
], "List");
_declareMethodList_3(["ChordDiagram"], "ChordDiagram", [[
  ["Graph", "chordDiagramToGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJR3JhcGgoCgkJCXNlbGYudmVydGV4TGlzdCwKCQkJc2VsZi5lZGdlTGlzdAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_2(_vertexList_1(_self), _edgeList_1(_self));
  }, ["self"]),
], [
  ["chordDiagramPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5HcmFwaC5jaXJjdWxhckdyYXBoUGxvdCgKCQkJKAoJCQkJZHJhd0NpcmNsZTogdHJ1ZQoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circularGraphPlot_2(
      _Graph_1(_self),
      _Record_1([["drawCircle", true]]),
    );
  }, ["self"]),
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLnNpemUgKiAyTDsKCQlsZXQgbCA9IHNlbGYubGVuZ3RoVmVjdG9yOwoJCTBMLnRvKG0gLSAxTCkuY29sbGVjdCB7IDppIHwKCQkJbGV0IGogPSAoaSArIGxbaSArIDFMXSkgJSBtOwoJCQlbaSwgal0uc29ydCArIDFMCgkJfS5udWIoPSkuc29ydCEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _asterisk_2(_size_1(_self), 2n);
    let _l = _lengthVector_1(_self);
    return _sortInPlace_1(
      _nub_2(
        _collect_2(
          _to_2(0n, _hyphenMinus_2(_m, 1n)),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _j = _percentSign_2(
              _plusSign_2(_i, _at_2(_l, _plusSign_2(_i, 1n))),
              _m,
            );
            return _plusSign_2(_sort_1([_i, _j]), 1n);
          }, ["i"]),
        ),
        _equalsSign_2,
      ),
    );
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sZW5ndGhWZWN0b3Iuc2l6ZSAvLyAyTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidusSolidus_2(_size_1(_lengthVector_1(_self)), 2n);
  }, ["self"]),
], [
  ["vertexList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzFMIC4uIHNlbGYuc2l6ZSAqIDJMXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _listRange_2(1n, _asterisk_2(_size_1(_self), 2n));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ChordDiagram", [[
  ["ChordDiagram"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYubGVuZ3RoVmVjdG9yVG9DaG9yZERpYWdyYW0KCQl9IHsKCQkJc2VsZi5lZGdlTGlzdFRvQ2hvcmREaWFncmFtCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _lengthVectorToChordDiagram_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _edgeListToChordDiagram_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["chordDiagramPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2hvcmREaWFncmFtKHNlbGYpLmNob3JkRGlhZ3JhbVBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chordDiagramPlot_1(_ChordDiagram_1(_self));
  }, ["self"]),
], [
  ["edgeListToChordDiagram"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBfXSA9IHNlbGYuc2hhcGU7CgkJbGV0IHYgPSBMaXN0KG0gKiAyTCwgMEwpOwoJCTFMLnRvRG8obSkgeyA6ZWFjaCB8CgkJCWxldCBbaSwgal0gPSBzZWxmW2VhY2hdOwoJCQl2W2ldIDo9IGogLSBpOwoJCQl2W2pdIDo9IChtICogMkwpIC0gKGogLSBpKQoJCX07CgkJbGVuZ3RoVmVjdG9yVG9DaG9yZERpYWdyYW0odikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let __SplUnused3 = _at_2(__SplVar1, 2n);
    let _v = _List_2(_asterisk_2(_m, 2n), 0n);
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_at_2(_self, _each), 2n);
        let _i = _at_2(__SplVar2, 1n);
        let _j = _at_2(__SplVar2, 2n);
        _putInPlace_3(_v, _i, _hyphenMinus_2(_j, _i));
        return _putInPlace_3(
          _v,
          _j,
          _hyphenMinus_2(_asterisk_2(_m, 2n), _hyphenMinus_2(_j, _i)),
        );
      }, ["each"]),
    );
    return _lengthVectorToChordDiagram_1(_v);
  }, ["self"]),
], [
  ["lengthVectorToChordDiagram"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ2hvcmREaWFncmFtKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedChordDiagram_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "ChordDiagram", [[
  ["chordDiagramCount"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQkxTAoJCX0gewoJCQlsZXQgYWxwaGEgPSB7IDpwIDpxIHwKCQkJCXEuaXNFdmVuLmlmIHsKCQkJCQkwTC50byhwIC8vIDIpLnN1bSB7IDprIHwKCQkJCQkJYmlub21pYWwocCwgMkwgKiBrKQoJCQkJCQkqCgkJCQkJCShxIF4gaykKCQkJCQkJKgoJCQkJCQkoKDJMICogaykgLSAxTCkuZG91YmxlRmFjdG9yaWFsCgkJCQkJfQoJCQkJfSB7CgkJCQkJKHEgXiAocCAvLyAyTCkpCgkJCQkJKgoJCQkJCShwIC0gMUwpLmRvdWJsZUZhY3RvcmlhbAoJCQkJfQoJCQl9OwoJCQkoMkwgKiBuKS5kaXZpc29ycy5zdW0geyA6cCB8CgkJCQlsZXQgcSA9ICgyTCAqIG4pIC8vIHA7CgkJCQlhbHBoYShwLCBxKSAqIGV1bGVyUGhpKHEpCgkJCX0gLy8gKDJMICogbikKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _alpha_2 = sl.annotateFunction(function (_p, _q) {
          /* Statements */
          return _if_3(
            _isEven_1(_q),
            sl.annotateFunction(function () {
              /* Statements */
              return _sum_2(
                _to_2(0n, _solidusSolidus_2(_p, 2n)),
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _asterisk_2(
                    _asterisk_2(
                      _binomial_2(_p, _asterisk_2(2n, _k)),
                      _circumflexAccent_2(_q, _k),
                    ),
                    _doubleFactorial_1(_hyphenMinus_2(_asterisk_2(2n, _k), 1n)),
                  );
                }, ["k"]),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _asterisk_2(
                _circumflexAccent_2(_q, _solidusSolidus_2(_p, 2n)),
                _doubleFactorial_1(_hyphenMinus_2(_p, 1n)),
              );
            }, []),
          );
        }, ["p", "q"]);
        sl.splArityCheck(_alpha_2, 2, "Initializer: _alpha_2");
        return _solidusSolidus_2(
          _sum_2(
            _divisors_1(_asterisk_2(2n, _n)),
            sl.annotateFunction(function (_p) {
              /* Statements */
              let _q = _solidusSolidus_2(_asterisk_2(2n, _n), _p);
              return _asterisk_2(_alpha_2(_p, _q), _eulerPhi_1(_q));
            }, ["p"]),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["chordDiagrams"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4uY2hvcmREaWFncmFtc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _chordDiagramsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
], [
  ["chordDiagramsDo"],
  ["n", "f/1"],
  "eyA6biA6Zi8xIHwKCQlsZXQgbSA9IDJMICogbjsKCQlsZXQgbCA9IExpc3QobSArIDFMLCAwTCk7CgkJbGV0IGEgPSBMaXN0VmlldyhsLCAxTCwgbSArIDFMLCAwTCk7CgkJbGV0IHNpbXBsZUNob3JkcyA9IHsgOnQgOnAgfAoJCQkodCA+IG0pLmlmIHsKCQkJCShtICUgcCA9IDBMKS5pZlRydWUgewoJCQkJCWYoQ2hvcmREaWFncmFtKGwuYWxsQnV0Rmlyc3QpKQoJCQkJfQoJCQl9IHsKCQkJCSgKCQkJCQlhW3RdID0gMEwgJiB7CgkJCQkJCSh0ICsgYVt0IC0gcF0pIDw9IG0KCQkJCQl9CgkJCQkpLmlmIHsKCQkJCQlhW3QgLSBwXS50b0RvKG0gLSB0KSB7IDpqIHwKCQkJCQkJKGFbdCArIGpdID0gMEwpLmlmVHJ1ZSB7CgkJCQkJCQlhW3RdIDo9IGo7CgkJCQkJCQlhW3QgKyBqXSA6PSBtIC0gajsKCQkJCQkJCShhW3RdID0gYVt0IC0gcF0pLmlmIHsKCQkJCQkJCQlzaW1wbGVDaG9yZHModCArIDFMLCBwKQoJCQkJCQkJfSB7CgkJCQkJCQkJc2ltcGxlQ2hvcmRzKHQgKyAxTCwgdCkKCQkJCQkJCX07CgkJCQkJCQlhW3QgKyBqXSA6PSAwTAoJCQkJCQl9CgkJCQkJfTsKCQkJCQlhW3RdIDo9IDBMCgkJCQl9IHsKCQkJCQkoYVt0XSA9IGFbdCAtIHBdKS5pZiB7CgkJCQkJCXNpbXBsZUNob3Jkcyh0ICsgMUwsIHApCgkJCQkJfSB7CgkJCQkJCShhW3RdID4gYVt0IC0gcF0pLmlmVHJ1ZSB7CgkJCQkJCQlzaW1wbGVDaG9yZHModCArIDFMLCB0KQoJCQkJCQl9CgkJCQkJfQoJCQkJfQoJCQl9CgkJfTsKCQlhWzFMXSA6PSAwTDsKCQlzaW1wbGVDaG9yZHMoMUwsIDFMKQoJfQ==",
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _n, _f_1"); /* Statements */
    let _m = _asterisk_2(2n, _n);
    let _l = _List_2(_plusSign_2(_m, 1n), 0n);
    let _a = _ListView_4(_l, 1n, _plusSign_2(_m, 1n), 0n);
    let _simpleChords_2 = sl.annotateFunction(function (_t, _p) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_t, _m),
        sl.annotateFunction(function () {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_percentSign_2(_m, _p), 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _f_1(_ChordDiagram_1(_allButFirst_1(_l)));
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _ampersand_2(
              _equalsSign_2(_at_2(_a, _t), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(
                  _plusSign_2(_t, _at_2(_a, _hyphenMinus_2(_t, _p))),
                  _m,
                );
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              _toDo_3(
                _at_2(_a, _hyphenMinus_2(_t, _p)),
                _hyphenMinus_2(_m, _t),
                sl.annotateFunction(function (_j) {
                  /* Statements */
                  return _ifTrue_2(
                    _equalsSign_2(_at_2(_a, _plusSign_2(_t, _j)), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _putInPlace_3(_a, _t, _j);
                      _putInPlace_3(
                        _a,
                        _plusSign_2(_t, _j),
                        _hyphenMinus_2(_m, _j),
                      );
                      _if_3(
                        _equalsSign_2(
                          _at_2(_a, _t),
                          _at_2(_a, _hyphenMinus_2(_t, _p)),
                        ),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _simpleChords_2(_plusSign_2(_t, 1n), _p);
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _simpleChords_2(_plusSign_2(_t, 1n), _t);
                        }, []),
                      );
                      return _putInPlace_3(_a, _plusSign_2(_t, _j), 0n);
                    }, []),
                  );
                }, ["j"]),
              );
              return _putInPlace_3(_a, _t, 0n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _equalsSign_2(_at_2(_a, _t), _at_2(_a, _hyphenMinus_2(_t, _p))),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _simpleChords_2(_plusSign_2(_t, 1n), _p);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ifTrue_2(
                    _greaterThanSign_2(
                      _at_2(_a, _t),
                      _at_2(_a, _hyphenMinus_2(_t, _p)),
                    ),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _simpleChords_2(_plusSign_2(_t, 1n), _t);
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["t", "p"]);
    sl.splArityCheck(_simpleChords_2, 2, "Initializer: _simpleChords_2");
    _putInPlace_3(_a, 1n, 0n);
    return _simpleChords_2(1n, 1n);
  }, ["n", "f/1"]),
]]);
