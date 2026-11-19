sl.extendTypeOrTraitWithMethod(
  "Float",
  "LowDiscrepancySequence",
  "sobolSequence",
  ["n", "d"],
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
  "{ :n :d |\n\t\tlet l = n.bitLength;\n\t\tlet v = List(l, nil);\n\t\tlet x = List(n, 0L);\n\t\td.isOne.if {\n\t\t\t1L.toDo(l) { :i |\n\t\t\t\tv[i] := 1L << (32L - i)\n\t\t\t}\n\t\t} {\n\t\t\tlet [_, s, a, m] = d.sobolSequenceData;\n\t\t\tm := Integer(m);\n\t\t\t(l <= s).if {\n\t\t\t\t1L.toDo(l) { :i |\n\t\t\t\t\tv[i] := m[i] << (32L - i)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t1L.toCollect(s) { :i |\n\t\t\t\t\tv[i] := m[i] << (32L - i)\n\t\t\t\t};\n\t\t\t\t(s + 1L).toDo(l) { :i |\n\t\t\t\t\tv[i] := v[i - s].bitXor(v[i - s] >> s);\n\t\t\t\t\t1L.toDo(2L - 1L) { :k | /* 2 - 1 */\n\t\t\t\t\t\tv[i] := v[i].bitXor(\n\t\t\t\t\t\t\t(a >> (s - 1L - k)).bitAnd(1L) * v[i - k]\n\t\t\t\t\t\t)\n\t\t\t\t\t};\n\t\t\t\t\tv\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\t2L.toDo(n) { :i |\n\t\t\tlet j = (i - 1L).rulerFunction;\n\t\t\tx[i] := x[i - 1L].bitXor(v[j])\n\t\t};\n\t\t(x / (2L ^ 32L))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "LowDiscrepancySequence",
  "sobolSequence",
  ["n", "d"],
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
  "{ :n :d |\n\t\tlet l = n.bitLength;\n\t\tlet v = List(l, nil);\n\t\tlet x = List(n, 0L);\n\t\td.isOne.if {\n\t\t\t1L.toDo(l) { :i |\n\t\t\t\tv[i] := 1L << (32L - i)\n\t\t\t}\n\t\t} {\n\t\t\tlet [_, s, a, m] = d.sobolSequenceData;\n\t\t\tm := Integer(m);\n\t\t\t(l <= s).if {\n\t\t\t\t1L.toDo(l) { :i |\n\t\t\t\t\tv[i] := m[i] << (32L - i)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t1L.toCollect(s) { :i |\n\t\t\t\t\tv[i] := m[i] << (32L - i)\n\t\t\t\t};\n\t\t\t\t(s + 1L).toDo(l) { :i |\n\t\t\t\t\tv[i] := v[i - s].bitXor(v[i - s] >> s);\n\t\t\t\t\t1L.toDo(2L - 1L) { :k | /* 2 - 1 */\n\t\t\t\t\t\tv[i] := v[i].bitXor(\n\t\t\t\t\t\t\t(a >> (s - 1L - k)).bitAnd(1L) * v[i - k]\n\t\t\t\t\t\t)\n\t\t\t\t\t};\n\t\t\t\t\tv\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\t2L.toDo(n) { :i |\n\t\t\tlet j = (i - 1L).rulerFunction;\n\t\t\tx[i] := x[i - 1L].bitXor(v[j])\n\t\t};\n\t\t(x / (2L ^ 32L))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "LowDiscrepancySequence",
  "sobolSequenceData",
  ["d"],
  sl.annotateFunction(function (_d) {
    /* Statements */
    return _at_2(_sobolSequenceData_1(_system), _hyphenMinus_2(_d, 1n));
  }, ["d"]),
  "{ :d |\n\t\tsystem.sobolSequenceData.at(d - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "LowDiscrepancySequence",
  "sobolSequenceData",
  ["d"],
  sl.annotateFunction(function (_d) {
    /* Statements */
    return _at_2(_sobolSequenceData_1(_system), _hyphenMinus_2(_d, 1n));
  }, ["d"]),
  "{ :d |\n\t\tsystem.sobolSequenceData.at(d - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LowDiscrepancySequence",
  "sobolSequence",
  ["shape"],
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
  "{ :shape |\n\t\tlet [m, n] = shape;\n\t\t1L.toCollect(n) { :d |\n\t\t\tsobolSequence(m, d)\n\t\t}.transpose\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "LowDiscrepancySequence",
  "sobolSequenceData",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SobolSequenceData");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem('SobolSequenceData')\n\t}",
);

_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "SobolSequenceData"],
      ["category", "Sequence/LowDiscrepancy"],
      ["url", "https://rohandrape.net/sw/hsc3-data/data/sobol/kuo.json"],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
