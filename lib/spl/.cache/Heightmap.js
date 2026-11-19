/*  Requires: RandomNumberGenerator  */

sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "Heightmap",
  "diamondSquareAlgorithm",
  ["self", "k", "h", "c"],
  sl.annotateFunction(function (_self, _k, _h, _c) {
    /* Statements */
    let _n = _plusSign_2(_circumflexAccent_2(2n, _k), 1n);
    let _ds = _circumflexAccent_2(2n, _hyphenMinus_2(0n, _h));
    let _average_5 = sl.annotateFunction(function (_d, _i, _j, _v, _offsets) {
      /* Statements */
      let _n = _at_2(_shape_1(_d), 1n);
      let _res = 0n;
      let _k = 0n;
      _do_2(
        _offsets,
        sl.annotateFunction(function (_each) {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(_each, 2n);
          let _p = _at_2(__SplVar1, 1n);
          let _q = _at_2(__SplVar1, 2n);
          let _pp = _plusSign_2(_i, _asterisk_2(_p, _v));
          let _qq = _plusSign_2(_j, _asterisk_2(_q, _v));
          return _ifTrue_2(
            _ampersand_2(
              _isBetween_3(_pp, 0n, _hyphenMinus_2(_n, 1n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _isBetween_3(_qq, 0n, _hyphenMinus_2(_n, 1n));
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              _res = _plusSign_2(
                _res,
                _at_2(_at_2(_d, _plusSign_2(_pp, 1n)), _plusSign_2(_qq, 1n)),
              );
              return _k = _plusSign_2(_k, 1n);
            }, []),
          );
        }, ["each"]),
      );
      return _solidus_2(_res, _k);
    }, ["d", "i", "j", "v", "offsets"]);
    sl.splArityCheck(_average_5, 5, "Initializer: _average_5");
    let _step_3 = sl.annotateFunction(function (_d, _w, _s) {
      /* Statements */
      let _n = _at_2(_shape_1(_d), 1n);
      let _v = _solidusSolidus_2(_w, 2n);
      let _diamond = [[-1n, -1n], [-1n, 1n], [1n, 1n], [1n, -1n]];
      let _square = [[-1n, 0n], [0n, -1n], [1n, 0n], [0n, 1n]];
      _do_2(
        _Range_3(_v, _hyphenMinus_2(_n, 1n), _w),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _do_2(
            _Range_3(_v, _hyphenMinus_2(_n, 1n), _w),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _putInPlace_3(
                _at_2(_d, _plusSign_2(_i, 1n)),
                _plusSign_2(_j, 1n),
                _plusSign_2(
                  _average_5(_d, _i, _j, _v, _diamond),
                  _nextRandomFloat_3(_self, _hyphenMinus_2(0n, _s), _s),
                ),
              );
            }, ["j"]),
          );
        }, ["i"]),
      );
      _do_2(
        _Range_3(_v, _hyphenMinus_2(_n, 1n), _w),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _do_2(
            _Range_3(0n, _hyphenMinus_2(_n, 1n), _w),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _putInPlace_3(
                _at_2(_d, _plusSign_2(_i, 1n)),
                _plusSign_2(_j, 1n),
                _plusSign_2(
                  _average_5(_d, _i, _j, _v, _square),
                  _nextRandomFloat_3(_self, _hyphenMinus_2(0n, _s), _s),
                ),
              );
            }, ["j"]),
          );
        }, ["i"]),
      );
      return _do_2(
        _Range_3(0n, _hyphenMinus_2(_n, 1n), _w),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _do_2(
            _Range_3(_v, _hyphenMinus_2(_n, 1n), _w),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _putInPlace_3(
                _at_2(_d, _plusSign_2(_i, 1n)),
                _plusSign_2(_j, 1n),
                _plusSign_2(
                  _average_5(_d, _i, _j, _v, _square),
                  _nextRandomFloat_3(_self, _hyphenMinus_2(0n, _s), _s),
                ),
              );
            }, ["j"]),
          );
        }, ["i"]),
      );
    }, ["d", "w", "s"]);
    sl.splArityCheck(_step_3, 3, "Initializer: _step_3");
    let _d = _zeroMatrix_1([_n, _n]);
    let _w = _hyphenMinus_2(_n, 1n);
    let _s = 1n;
    _putInPlace_3(_at_2(_d, _n), 1n, _at_2(_c, 1n));
    _putInPlace_3(_at_2(_d, _n), _n, _at_2(_c, 2n));
    _putInPlace_3(_at_2(_d, 1n), _n, _at_2(_c, 3n));
    _putInPlace_3(_at_2(_d, 1n), 1n, _at_2(_c, 4n));
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_w, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _step_3(_d, _w, _s);
        _w = _solidusSolidus_2(_w, 2n);
        return _s = _asterisk_2(_s, _ds);
      }, []),
    );
    return _d;
  }, ["self", "k", "h", "c"]),
  "{ :self :k :h :c |\n\t\tlet n = (2 ^ k) + 1;\n\t\tlet ds = 2 ^ (0 - h);\n\t\tlet average = { :d :i :j :v :offsets |\n\t\t\tlet n = d.shape[1];\n\t\t\tlet res = 0;\n\t\t\tlet k = 0;\n\t\t\toffsets.do { :each |\n\t\t\t\tlet [p, q] = each;\n\t\t\t\tlet pp = i + (p * v);\n\t\t\t\tlet qq = j + (q * v);\n\t\t\t\t(\n\t\t\t\t\tpp.isBetween(0, n - 1) & {\n\t\t\t\t\t\tqq.isBetween(0, n - 1)\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\tres := res + d[pp + 1][qq + 1];\n\t\t\t\t\tk := k + 1\n\t\t\t\t}\n\t\t\t};\n\t\t\tres / k\n\t\t};\n\t\tlet step = { :d :w :s |\n\t\t\tlet n = d.shape[1];\n\t\t\tlet v = w // 2;\n\t\t\tlet diamond = [-1 -1; -1 1; 1 1; 1 -1];\n\t\t\tlet square = [-1 0; 0 -1; 1 0; 0 1];\n\t\t\tRange(v, n - 1, w).do { :i |\n\t\t\t\tRange(v, n - 1, w).do { :j |\n\t\t\t\t\td[i + 1][j + 1] := average(d, i, j, v, diamond) + self.nextRandomFloat(0 - s, s)\n\t\t\t\t}\n\t\t\t};\n\t\t\tRange(v, n - 1, w).do { :i |\n\t\t\t\tRange(0, n - 1, w).do { :j |\n\t\t\t\t\td[i + 1][j + 1] := average(d, i, j, v, square) + self.nextRandomFloat(0 - s, s)\n\t\t\t\t}\n\t\t\t};\n\t\t\tRange(0, n - 1, w).do { :i |\n\t\t\t\tRange(v, n - 1, w).do { :j |\n\t\t\t\t\td[i + 1][j + 1] := average(d, i, j, v, square) + self.nextRandomFloat(0 - s, s)\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tlet d = [n n].zeroMatrix;\n\t\tlet w = n - 1;\n\t\tlet s = 1;\n\t\td[n][1] := c[1];\n\t\td[n][n] := c[2];\n\t\td[1][n] := c[3];\n\t\td[1][1] := c[4];\n\t\t{ w > 1 }.whileTrue {\n\t\t\tstep(d, w, s);\n\t\t\tw := w // 2;\n\t\t\ts := s * ds\n\t\t};\n\t\td\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "Heightmap",
  "diamondSquareAlgorithm",
  ["self", "k", "h"],
  sl.annotateFunction(function (_self, _k, _h) {
    /* Statements */
    return _diamondSquareAlgorithm_4(_self, _k, _h, [0n, 0n, 0n, 0n]);
  }, ["self", "k", "h"]),
  "{ :self :k :h |\n\t\tself.diamondSquareAlgorithm(k, h, [0 0 0 0])\n\t}",
);
