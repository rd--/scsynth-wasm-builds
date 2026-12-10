/*  Requires: LibraryItem  */

_declareMethodList_3(["Integer", "@SmallInteger"], "LowDiscrepancySequence", [[
  ["sobolSequence"],
  ["n", "d"],
  "eyA6biA6ZCB8CgkJbGV0IGwgPSBuLmJpdExlbmd0aDsKCQlsZXQgdiA9IExpc3QobCwgbmlsKTsKCQlsZXQgeCA9IExpc3QobiwgMEwpOwoJCWQuaXNPbmUuaWYgewoJCQkxTC50b0RvKGwpIHsgOmkgfAoJCQkJdltpXSA6PSAxTCA8PCAoMzJMIC0gaSkKCQkJfQoJCX0gewoJCQlsZXQgW18sIHMsIGEsIG1dID0gZC5zb2JvbFNlcXVlbmNlRGF0YTsKCQkJbSA6PSBJbnRlZ2VyKG0pOwoJCQkobCA8PSBzKS5pZiB7CgkJCQkxTC50b0RvKGwpIHsgOmkgfAoJCQkJCXZbaV0gOj0gbVtpXSA8PCAoMzJMIC0gaSkKCQkJCX0KCQkJfSB7CgkJCQkxTC50b0NvbGxlY3QocykgeyA6aSB8CgkJCQkJdltpXSA6PSBtW2ldIDw8ICgzMkwgLSBpKQoJCQkJfTsKCQkJCShzICsgMUwpLnRvRG8obCkgeyA6aSB8CgkJCQkJdltpXSA6PSB2W2kgLSBzXS5iaXRYb3IodltpIC0gc10gPj4gcyk7CgkJCQkJMUwudG9EbygyTCAtIDFMKSB7IDprIHwgLyogMiAtIDEgKi8KCQkJCQkJdltpXSA6PSB2W2ldLmJpdFhvcigKCQkJCQkJCShhID4+IChzIC0gMUwgLSBrKSkuYml0QW5kKDFMKSAqIHZbaSAtIGtdCgkJCQkJCSkKCQkJCQl9OwoJCQkJCXYKCQkJCX0KCQkJfQoJCX07CgkJMkwudG9EbyhuKSB7IDppIHwKCQkJbGV0IGogPSAoaSAtIDFMKS5ydWxlckZ1bmN0aW9uOwoJCQl4W2ldIDo9IHhbaSAtIDFMXS5iaXRYb3IodltqXSkKCQl9OwoJCSh4IC8gKDJMIF4gMzJMKSkKCX0=",
  sl.annotateFunction(function (_n, _d) {
    /* Statements */
    let _l = _bitLength_1(_n);
    let _v = _List_2(_l, null);
    let _x = _List_2(_n, 0n);
    _if_3(
      _isOne_1(_d),
      sl.annotateFunction(function () {
        /* Statements */
        return _toDo_3(
          1n,
          _l,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _putInPlace_3(
              _v,
              _i,
              _lessThanSignLessThanSign_2(1n, _hyphenMinus_2(32n, _i)),
            );
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_sobolSequenceData_1(_d), 4n);
        let __SplUnused3 = _at_2(__SplVar1, 1n);
        let _s = _at_2(__SplVar1, 2n);
        let _a = _at_2(__SplVar1, 3n);
        let _m = _at_2(__SplVar1, 4n);
        _m = _Integer_1(_m);
        return _if_3(
          _lessThanSignEqualsSign_2(_l, _s),
          sl.annotateFunction(function () {
            /* Statements */
            return _toDo_3(
              1n,
              _l,
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _putInPlace_3(
                  _v,
                  _i,
                  _lessThanSignLessThanSign_2(
                    _at_2(_m, _i),
                    _hyphenMinus_2(32n, _i),
                  ),
                );
              }, ["i"]),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _toCollect_3(
              1n,
              _s,
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _putInPlace_3(
                  _v,
                  _i,
                  _lessThanSignLessThanSign_2(
                    _at_2(_m, _i),
                    _hyphenMinus_2(32n, _i),
                  ),
                );
              }, ["i"]),
            );
            return _toDo_3(
              _plusSign_2(_s, 1n),
              _l,
              sl.annotateFunction(function (_i) {
                /* Statements */
                _putInPlace_3(
                  _v,
                  _i,
                  _bitXor_2(
                    _at_2(_v, _hyphenMinus_2(_i, _s)),
                    _greaterThanSignGreaterThanSign_2(
                      _at_2(_v, _hyphenMinus_2(_i, _s)),
                      _s,
                    ),
                  ),
                );
                _toDo_3(
                  1n,
                  _hyphenMinus_2(2n, 1n),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _putInPlace_3(
                      _v,
                      _i,
                      _bitXor_2(
                        _at_2(_v, _i),
                        _asterisk_2(
                          _bitAnd_2(
                            _greaterThanSignGreaterThanSign_2(
                              _a,
                              _hyphenMinus_2(_hyphenMinus_2(_s, 1n), _k),
                            ),
                            1n,
                          ),
                          _at_2(_v, _hyphenMinus_2(_i, _k)),
                        ),
                      ),
                    );
                  }, ["k"]),
                );
                return _v;
              }, ["i"]),
            );
          }, []),
        );
      }, []),
    );
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _rulerFunction_1(_hyphenMinus_2(_i, 1n));
        return _putInPlace_3(
          _x,
          _i,
          _bitXor_2(_at_2(_x, _hyphenMinus_2(_i, 1n)), _at_2(_v, _j)),
        );
      }, ["i"]),
    );
    return (_solidus_2(_x, _circumflexAccent_2(2n, 32n)));
  }, ["n", "d"]),
], [
  ["sobolSequenceData"],
  ["d"],
  "eyA6ZCB8CgkJc3lzdGVtLnNvYm9sU2VxdWVuY2VEYXRhLmF0KGQgLSAxTCkKCX0=",
  sl.annotateFunction(function (_d) {
    /* Statements */
    return _at_2(_sobolSequenceData_1(_system), _hyphenMinus_2(_d, 1n));
  }, ["d"]),
]]);
_declareMethodList_3(["List"], "LowDiscrepancySequence", [[
  ["sobolSequence"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCWxldCBbbSwgbl0gPSBzaGFwZTsKCQkxTC50b0NvbGxlY3QobikgeyA6ZCB8CgkJCXNvYm9sU2VxdWVuY2UobSwgZCkKCQl9LnRyYW5zcG9zZQoJfQ==",
  sl.annotateFunction(function (_shape) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_shape, 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    return _transpose_1(_toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _sobolSequence_2(_m, _d);
      }, ["d"]),
    ));
  }, ["shape"]),
]]);
_declareMethodList_3(["System"], "LowDiscrepancySequence", [[
  ["sobolSequenceData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NvYm9sU2VxdWVuY2VEYXRhJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SobolSequenceData");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SobolSequenceData"],
      ["category", "Sequence/LowDiscrepancy"],
      ["url", "https://rohandrape.net/sw/hsc3-data/data/sobol/kuo.json"],
      ["mimeType", "application/json"],
      ["parser", _Integer_1],
    ]),
  ),
);
