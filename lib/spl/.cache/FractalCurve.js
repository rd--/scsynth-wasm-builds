sl.extendTypeOrTraitWithMethod(
  "String",
  "FractalCurve",
  "simpleLindenmayerSystem",
  ["stepLetters", "plusMinus", "rule", "initialCondition", "count"],
  sl.annotateFunction(
    function (_stepLetters, _plusMinus, _rule, _initialCondition, _count) {
      /* Statements */
      let _angle = 0n;
      let _answer = [[0n, 0n]];
      let _keepLetters = _plusSignPlusSign_2(_stepLetters, "+-");
      let __SplVar1 = _assertIsOfSize_2(_plusMinus, 2n);
      let _plusAngle = _at_2(__SplVar1, 1n);
      let _minusAngle = _at_2(__SplVar1, 2n);
      _do_2(
        _characters_1(
          _select_2(
            _last_1(
              _substitutionSystem_3(
                _Map_1(
                  _plusSignPlusSign_2(_rule, [
                    _hyphenMinusGreaterThanSign_2("+", "+"),
                    _hyphenMinusGreaterThanSign_2("-", "-"),
                  ]),
                ),
                _initialCondition,
                _count,
              ),
            ),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _includes_2(_keepLetters, _each);
            }, ["each"]),
          ),
        ),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _if_3(
            _includes_2(_stepLetters, _each),
            sl.annotateFunction(function () {
              /* Statements */
              return _addInPlace_2(
                _answer,
                _plusSign_2(_last_1(_answer), _angleVector_1(_angle)),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              let _delta = _if_3(
                _equalsSign_2(_each, "+"),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusAngle;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _minusAngle;
                }, []),
              );
              return _angle = _plusSign_2(_angle, _delta);
            }, []),
          );
        }, ["each"]),
      );
      return _answer;
    },
    ["stepLetters", "plusMinus", "rule", "initialCondition", "count"],
  ),
  "{ :stepLetters :plusMinus :rule :initialCondition :count |\n\t\tlet angle = 0;\n\t\tlet answer = [[0 0]];\n\t\tlet keepLetters = stepLetters ++ '+-';\n\t\tlet [plusAngle, minusAngle] = plusMinus;\n\t\t(rule ++ ['+' -> '+', '-' -> '-'])\n\t\t.Map\n\t\t.substitutionSystem(initialCondition, count)\n\t\t.last\n\t\t.select { :each |\n\t\t\tkeepLetters.includes(each)\n\t\t}.characters.do { :each |\n\t\t\tstepLetters.includes(each).if {\n\t\t\t\tanswer.add!(answer.last + angle.angleVector)\n\t\t\t} {\n\t\t\t\tlet delta = (each = '+').if {\n\t\t\t\t\tplusAngle\n\t\t\t\t} {\n\t\t\t\t\tminusAngle\n\t\t\t\t};\n\t\t\t\tangle := angle + delta\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "blancmangeCurve",
  ["d"],
  sl.annotateFunction(function (_d) {
    /* Statements */
    let _k = _circumflexAccent_2(2n, _d);
    let _b = _List_2(_plusSign_2(_k, 1n), null);
    _putInPlace_3(_b, _plusSign_2(0n, 1n), 0n);
    _putInPlace_3(_b, _plusSign_2(_k, 1n), 0n);
    _toByDo_4(
      _d,
      1n,
      -1n,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _toByDo_4(
          0n,
          _hyphenMinus_2(_k, 1n),
          _circumflexAccent_2(2n, _n),
          sl.annotateFunction(function (_m) {
            /* Statements */
            let _i = _plusSign_2(
              _plusSign_2(_m, _circumflexAccent_2(2n, _hyphenMinus_2(_n, 1n))),
              1n,
            );
            let _j = _plusSign_2(_m, 1n);
            let _k = _plusSign_2(
              _plusSign_2(_m, _circumflexAccent_2(2n, _n)),
              1n,
            );
            return _putInPlace_3(
              _b,
              _i,
              _plusSign_2(
                _circumflexAccent_2(2n, _n),
                _asterisk_2(0.5, _plusSign_2(_at_2(_b, _j), _at_2(_b, _k))),
              ),
            );
          }, ["m"]),
        );
      }, ["n"]),
    );
    return _b;
  }, ["d"]),
  "{ :d |\n\t\tlet k = 2 ^ d;\n\t\tlet b = List(k + 1, nil);\n\t\tb[0 + 1] := 0;\n\t\tb[k + 1] := 0;\n\t\td.toByDo(1, -1) { :n |\n\t\t\t0.toByDo(k - 1, 2 ^ n) { :m |\n\t\t\t\tlet i = m + (2 ^ (n - 1)) + 1;\n\t\t\t\tlet j = m + 1;\n\t\t\t\tlet k = m + (2 ^ n) + 1;\n\t\t\t\tb[i] := (2 ^ n) + (0.5 * (b[j] + b[k]))\n\t\t\t}\n\t\t};\n\t\tb\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "blancmangeCurve",
  ["d"],
  sl.annotateFunction(function (_d) {
    /* Statements */
    let _k = _circumflexAccent_2(2n, _d);
    let _b = _List_2(_plusSign_2(_k, 1n), null);
    _putInPlace_3(_b, _plusSign_2(0n, 1n), 0n);
    _putInPlace_3(_b, _plusSign_2(_k, 1n), 0n);
    _toByDo_4(
      _d,
      1n,
      -1n,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _toByDo_4(
          0n,
          _hyphenMinus_2(_k, 1n),
          _circumflexAccent_2(2n, _n),
          sl.annotateFunction(function (_m) {
            /* Statements */
            let _i = _plusSign_2(
              _plusSign_2(_m, _circumflexAccent_2(2n, _hyphenMinus_2(_n, 1n))),
              1n,
            );
            let _j = _plusSign_2(_m, 1n);
            let _k = _plusSign_2(
              _plusSign_2(_m, _circumflexAccent_2(2n, _n)),
              1n,
            );
            return _putInPlace_3(
              _b,
              _i,
              _plusSign_2(
                _circumflexAccent_2(2n, _n),
                _asterisk_2(0.5, _plusSign_2(_at_2(_b, _j), _at_2(_b, _k))),
              ),
            );
          }, ["m"]),
        );
      }, ["n"]),
    );
    return _b;
  }, ["d"]),
  "{ :d |\n\t\tlet k = 2 ^ d;\n\t\tlet b = List(k + 1, nil);\n\t\tb[0 + 1] := 0;\n\t\tb[k + 1] := 0;\n\t\td.toByDo(1, -1) { :n |\n\t\t\t0.toByDo(k - 1, 2 ^ n) { :m |\n\t\t\t\tlet i = m + (2 ^ (n - 1)) + 1;\n\t\t\t\tlet j = m + 1;\n\t\t\t\tlet k = m + (2 ^ n) + 1;\n\t\t\t\tb[i] := (2 ^ n) + (0.5 * (b[j] + b[k]))\n\t\t\t}\n\t\t};\n\t\tb\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "cantorDust",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(0n, [[0n, 0n, 0n], [0n, 0n, 0n], [
            0n,
            0n,
            0n,
          ]]),
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 0n, 1n], [0n, 0n, 0n], [
            1n,
            0n,
            1n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\t0 -> [0 0 0; 0 0 0; 0 0 0],\n\t\t\t1 -> [1 0 1; 0 0 0; 1 0 1]\n\t\t]\n\t\t.substitutionSystem([[1]], self)\n\t\t.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "cantorDust",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(0n, [[0n, 0n, 0n], [0n, 0n, 0n], [
            0n,
            0n,
            0n,
          ]]),
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 0n, 1n], [0n, 0n, 0n], [
            1n,
            0n,
            1n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\t0 -> [0 0 0; 0 0 0; 0 0 0],\n\t\t\t1 -> [1 0 1; 0 0 0; 1 0 1]\n\t\t]\n\t\t.substitutionSystem([[1]], self)\n\t\t.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "dragonCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
            [
              _hyphenMinusGreaterThanSign_2("F", "F"),
              _hyphenMinusGreaterThanSign_2("X", "X+YF+"),
              _hyphenMinusGreaterThanSign_2("Y", "-FX-Y"),
            ],
            "FX",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _a = _iterate_3(
            sl.annotateFunction(function (_x) {
              /* Statements */
              return _plusSignPlusSign_2(_x, _reverse_1(_i_1(_x)));
            }, ["x"]),
            [1n],
            _self,
          );
          return _realImaginary_1(_plusSignPlusSign_2([0n], _prefixSum_1(_a)));
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/2.pi -1/2.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'F' -> 'F',\n\t\t\t\t\t\t\t'X' -> 'X+YF+',\n\t\t\t\t\t\t\t'Y' -> '-FX-Y'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'FX',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet a = { :x |\n\t\t\t\t\t\tx ++ x.i.reverse\n\t\t\t\t\t}.iterate([1], self);\n\t\t\t\t\t([0] ++ a.prefixSum).realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "dragonCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
            [
              _hyphenMinusGreaterThanSign_2("F", "F"),
              _hyphenMinusGreaterThanSign_2("X", "X+YF+"),
              _hyphenMinusGreaterThanSign_2("Y", "-FX-Y"),
            ],
            "FX",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _a = _iterate_3(
            sl.annotateFunction(function (_x) {
              /* Statements */
              return _plusSignPlusSign_2(_x, _reverse_1(_i_1(_x)));
            }, ["x"]),
            [1n],
            _self,
          );
          return _realImaginary_1(_plusSignPlusSign_2([0n], _prefixSum_1(_a)));
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/2.pi -1/2.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'F' -> 'F',\n\t\t\t\t\t\t\t'X' -> 'X+YF+',\n\t\t\t\t\t\t\t'Y' -> '-FX-Y'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'FX',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet a = { :x |\n\t\t\t\t\t\tx ++ x.i.reverse\n\t\t\t\t\t}.iterate([1], self);\n\t\t\t\t\t([0] ++ a.prefixSum).realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "heighwayDragonCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
            [
              _hyphenMinusGreaterThanSign_2("F", "F"),
              _hyphenMinusGreaterThanSign_2("X", "X+YF+"),
              _hyphenMinusGreaterThanSign_2("Y", "-FX-Y"),
            ],
            "FX",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _a = _iterate_3(
            sl.annotateFunction(function (_x) {
              /* Statements */
              return _plusSignPlusSign_2(_x, _reverse_1(_i_1(_x)));
            }, ["x"]),
            [1n],
            _self,
          );
          return _realImaginary_1(_plusSignPlusSign_2([0n], _prefixSum_1(_a)));
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/2.pi -1/2.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'F' -> 'F',\n\t\t\t\t\t\t\t'X' -> 'X+YF+',\n\t\t\t\t\t\t\t'Y' -> '-FX-Y'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'FX',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet a = { :x |\n\t\t\t\t\t\tx ++ x.i.reverse\n\t\t\t\t\t}.iterate([1], self);\n\t\t\t\t\t([0] ++ a.prefixSum).realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "heighwayDragonCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
            [
              _hyphenMinusGreaterThanSign_2("F", "F"),
              _hyphenMinusGreaterThanSign_2("X", "X+YF+"),
              _hyphenMinusGreaterThanSign_2("Y", "-FX-Y"),
            ],
            "FX",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _a = _iterate_3(
            sl.annotateFunction(function (_x) {
              /* Statements */
              return _plusSignPlusSign_2(_x, _reverse_1(_i_1(_x)));
            }, ["x"]),
            [1n],
            _self,
          );
          return _realImaginary_1(_plusSignPlusSign_2([0n], _prefixSum_1(_a)));
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/2.pi -1/2.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'F' -> 'F',\n\t\t\t\t\t\t\t'X' -> 'X+YF+',\n\t\t\t\t\t\t\t'Y' -> '-FX-Y'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'FX',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet a = { :x |\n\t\t\t\t\t\tx ++ x.i.reverse\n\t\t\t\t\t}.iterate([1], self);\n\t\t\t\t\t([0] ++ a.prefixSum).realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "fibonacciCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = [0n, 0n];
    let _answer = [_p];
    let _theta = _pi_1(_Fraction_2(1n, 2n));
    _toDo_3(
      1n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _m = _fibonacciWord_1(_n);
        _p = _plusSign_2(_p, _angleVector_1(_theta));
        _addInPlace_2(_answer, _p);
        return _ifTrue_2(
          _equalsSign_2(_m, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            let _delta = _if_3(
              _isEven_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _pi_1(_Fraction_2(-1n, 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _pi_1(_Fraction_2(1n, 2n));
              }, []),
            );
            return _theta = _plusSign_2(_theta, _delta);
          }, []),
        );
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet p = [0 0];\n\t\tlet answer = [p];\n\t\tlet theta = 1/2.pi;\n\t\t1.toDo(self) { :n |\n\t\t\tlet m = n.fibonacciWord;\n\t\t\tp := p + theta.angleVector;\n\t\t\tanswer.add!(p);\n\t\t\t(m = 0).ifTrue {\n\t\t\t\tlet delta = n.isEven.if { -1/2.pi } { 1/2.pi };\n\t\t\t\ttheta := theta + delta\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "fibonacciCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = [0n, 0n];
    let _answer = [_p];
    let _theta = _pi_1(_Fraction_2(1n, 2n));
    _toDo_3(
      1n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _m = _fibonacciWord_1(_n);
        _p = _plusSign_2(_p, _angleVector_1(_theta));
        _addInPlace_2(_answer, _p);
        return _ifTrue_2(
          _equalsSign_2(_m, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            let _delta = _if_3(
              _isEven_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _pi_1(_Fraction_2(-1n, 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _pi_1(_Fraction_2(1n, 2n));
              }, []),
            );
            return _theta = _plusSign_2(_theta, _delta);
          }, []),
        );
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet p = [0 0];\n\t\tlet answer = [p];\n\t\tlet theta = 1/2.pi;\n\t\t1.toDo(self) { :n |\n\t\t\tlet m = n.fibonacciWord;\n\t\t\tp := p + theta.angleVector;\n\t\t\tanswer.add!(p);\n\t\t\t(m = 0).ifTrue {\n\t\t\t\tlet delta = n.isEven.if { -1/2.pi } { 1/2.pi };\n\t\t\t\ttheta := theta + delta\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "fibonacciWordFractal",
  ["n", "theta"],
  sl.annotateFunction(function (_n, _theta) {
    /* Statements */
    let _t = _degree_1(90n);
    return _round_1(
      _anglePath_4(
        _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_k) {
            /* Statements */
            let _w = _fibonacciWord_1(_k);
            return _if_3(
              _equalsSign_2(_w, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEven_1(_k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _negate_1(_t);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _t;
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, ["k"]),
        ),
        [1n],
        [0n, 0n],
        _plusSign_2(_negate_1(_t), _theta),
      ),
    );
  }, ["n", "theta"]),
  "{ :n :theta |\n\t\tlet t = 90.degree;\n\t\t1.toCollect(n) { :k |\n\t\t\tlet w = k.fibonacciWord;\n\t\t\t(w = 0).if {\n\t\t\t\tk.isEven.if { -t } { t }\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}.anglePath([1], [0 0], -t + theta).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "fibonacciWordFractal",
  ["n", "theta"],
  sl.annotateFunction(function (_n, _theta) {
    /* Statements */
    let _t = _degree_1(90n);
    return _round_1(
      _anglePath_4(
        _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_k) {
            /* Statements */
            let _w = _fibonacciWord_1(_k);
            return _if_3(
              _equalsSign_2(_w, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEven_1(_k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _negate_1(_t);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _t;
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, ["k"]),
        ),
        [1n],
        [0n, 0n],
        _plusSign_2(_negate_1(_t), _theta),
      ),
    );
  }, ["n", "theta"]),
  "{ :n :theta |\n\t\tlet t = 90.degree;\n\t\t1.toCollect(n) { :k |\n\t\t\tlet w = k.fibonacciWord;\n\t\t\t(w = 0).if {\n\t\t\t\tk.isEven.if { -t } { t }\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}.anglePath([1], [0 0], -t + theta).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "gosperCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "AB",
      [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
      [
        _hyphenMinusGreaterThanSign_2("A", "A-B--B+A++AA+B-"),
        _hyphenMinusGreaterThanSign_2("B", "+A-BB--B-A++A+B"),
      ],
      "A",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'AB'.simpleLindenmayerSystem(\n\t\t\t[1/3.pi -1/3.pi],\n\t\t\t[\n\t\t\t\t'A' -> 'A-B--B+A++AA+B-',\n\t\t\t\t'B' -> '+A-BB--B-A++A+B'\n\t\t\t],\n\t\t\t'A',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "gosperCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "AB",
      [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
      [
        _hyphenMinusGreaterThanSign_2("A", "A-B--B+A++AA+B-"),
        _hyphenMinusGreaterThanSign_2("B", "+A-BB--B-A++A+B"),
      ],
      "A",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'AB'.simpleLindenmayerSystem(\n\t\t\t[1/3.pi -1/3.pi],\n\t\t\t[\n\t\t\t\t'A' -> 'A-B--B+A++AA+B-',\n\t\t\t\t'B' -> '+A-BB--B-A++A+B'\n\t\t\t],\n\t\t\t'A',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "hafermanCarpet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(0n, [[1n, 1n, 1n], [1n, 1n, 1n], [
            1n,
            1n,
            1n,
          ]]),
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 0n, 1n], [0n, 1n, 0n], [
            1n,
            0n,
            1n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\t0 -> [1 1 1; 1 1 1; 1 1 1],\n\t\t\t1 -> [1 0 1; 0 1 0; 1 0 1]\n\t\t]\n\t\t.substitutionSystem([[1]], self)\n\t\t.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "hafermanCarpet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(0n, [[1n, 1n, 1n], [1n, 1n, 1n], [
            1n,
            1n,
            1n,
          ]]),
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 0n, 1n], [0n, 1n, 0n], [
            1n,
            0n,
            1n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\t0 -> [1 1 1; 1 1 1; 1 1 1],\n\t\t\t1 -> [1 0 1; 0 1 0; 1 0 1]\n\t\t]\n\t\t.substitutionSystem([[1]], self)\n\t\t.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "hilbertCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("A", "+BF-AFA-FB+"),
        _hyphenMinusGreaterThanSign_2("B", "-AF+BFB+FA-"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "A",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/2.pi -1/2.pi],\n\t\t\t[\n\t\t\t\t'A' -> '+BF-AFA-FB+',\n\t\t\t\t'B' -> '-AF+BFB+FA-',\n\t\t\t\t'F' -> 'F'\n\t\t\t],\n\t\t\t'A',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "hilbertCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("A", "+BF-AFA-FB+"),
        _hyphenMinusGreaterThanSign_2("B", "-AF+BFB+FA-"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "A",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/2.pi -1/2.pi],\n\t\t\t[\n\t\t\t\t'A' -> '+BF-AFA-FB+',\n\t\t\t\t'B' -> '-AF+BFB+FA-',\n\t\t\t\t'F' -> 'F'\n\t\t\t],\n\t\t\t'A',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "kochCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
            [_hyphenMinusGreaterThanSign_2("F", "F+F--F+F")],
            "F",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _h = [
            1n,
            _Complex_2(0.0, 1.0),
            _Complex_2(-1.0, 1.0),
            -1n,
            _Complex_2(0.0, -1.0),
            _Complex_2(1.0, -1.0),
          ];
          let _z = 0n;
          let _a = [_z];
          _toDo_3(
            0n,
            _hyphenMinus_2(_self, 1n),
            sl.annotateFunction(function (_n) {
              /* Statements */
              let _q = _integerDigits_2(_n, 4n);
              let _r = _size_1(_q);
              let _d = _sum_2(
                _to_2(1n, _r),
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _if_3(
                    _equalsSign_2(_at_2(_q, _k), 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return 1n;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _if_3(
                        _equalsSign_2(_at_2(_q, _k), 2n),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return -1n;
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return 0n;
                        }, []),
                      );
                    }, []),
                  );
                }, ["k"]),
              );
              _z = _plusSign_2(
                _z,
                _at_2(_h, _plusSign_2(_percentSign_2(_d, 6n), 1n)),
              );
              return _addInPlace_2(_a, _z);
            }, ["n"]),
          );
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/3.pi -1/3.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'F' -> 'F+F--F+F'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'F',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet h = [1 0J1 -1J1 -1 0J-1 1J-1];\n\t\t\t\t\tlet z = 0;\n\t\t\t\t\tlet a = [z];\n\t\t\t\t\t0.toDo(self - 1) { :n |\n\t\t\t\t\t\tlet q = n.integerDigits(4);\n\t\t\t\t\t\tlet r = q.size;\n\t\t\t\t\t\tlet d = 1.to(r).sum { :k |\n\t\t\t\t\t\t\t(q[k] = 1).if {\n\t\t\t\t\t\t\t\t1\n\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t(q[k] = 2).if {\n\t\t\t\t\t\t\t\t\t-1\n\t\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t\t0\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t\tz := z + h[d % 6 + 1];\n\t\t\t\t\t\ta.add!(z)\n\t\t\t\t\t};\n\t\t\t\t\ta.realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "kochCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
            [_hyphenMinusGreaterThanSign_2("F", "F+F--F+F")],
            "F",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _h = [
            1n,
            _Complex_2(0.0, 1.0),
            _Complex_2(-1.0, 1.0),
            -1n,
            _Complex_2(0.0, -1.0),
            _Complex_2(1.0, -1.0),
          ];
          let _z = 0n;
          let _a = [_z];
          _toDo_3(
            0n,
            _hyphenMinus_2(_self, 1n),
            sl.annotateFunction(function (_n) {
              /* Statements */
              let _q = _integerDigits_2(_n, 4n);
              let _r = _size_1(_q);
              let _d = _sum_2(
                _to_2(1n, _r),
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _if_3(
                    _equalsSign_2(_at_2(_q, _k), 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return 1n;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _if_3(
                        _equalsSign_2(_at_2(_q, _k), 2n),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return -1n;
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return 0n;
                        }, []),
                      );
                    }, []),
                  );
                }, ["k"]),
              );
              _z = _plusSign_2(
                _z,
                _at_2(_h, _plusSign_2(_percentSign_2(_d, 6n), 1n)),
              );
              return _addInPlace_2(_a, _z);
            }, ["n"]),
          );
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/3.pi -1/3.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'F' -> 'F+F--F+F'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'F',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet h = [1 0J1 -1J1 -1 0J-1 1J-1];\n\t\t\t\t\tlet z = 0;\n\t\t\t\t\tlet a = [z];\n\t\t\t\t\t0.toDo(self - 1) { :n |\n\t\t\t\t\t\tlet q = n.integerDigits(4);\n\t\t\t\t\t\tlet r = q.size;\n\t\t\t\t\t\tlet d = 1.to(r).sum { :k |\n\t\t\t\t\t\t\t(q[k] = 1).if {\n\t\t\t\t\t\t\t\t1\n\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t(q[k] = 2).if {\n\t\t\t\t\t\t\t\t\t-1\n\t\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t\t0\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t\tz := z + h[d % 6 + 1];\n\t\t\t\t\t\ta.add!(z)\n\t\t\t\t\t};\n\t\t\t\t\ta.realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "levyCCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 4n)), _pi_1(_Fraction_2(-1n, 4n))],
            [_hyphenMinusGreaterThanSign_2("F", "+F--F+")],
            "F",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _z = 0n;
          let _a = [0n];
          _toDo_3(
            0n,
            _hyphenMinus_2(_self, 1n),
            sl.annotateFunction(function (_n) {
              /* Statements */
              _z = _plusSign_2(
                _z,
                _circumflexAccent_2(_Complex_2(0.0, 1.0), _hammingWeight_1(_n)),
              );
              return _addInPlace_2(_a, _z);
            }, ["n"]),
          );
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/4.pi -1/4.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'F' -> '+F--F+'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'F',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet z = 0;\n\t\t\t\t\tlet a = [0];\n\t\t\t\t\t0.toDo(self - 1) { :n |\n\t\t\t\t\t\tz := z + (0J1 ^ n.hammingWeight);\n\t\t\t\t\t\ta.add!(z)\n\t\t\t\t\t};\n\t\t\t\t\ta.realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "levyCCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 4n)), _pi_1(_Fraction_2(-1n, 4n))],
            [_hyphenMinusGreaterThanSign_2("F", "+F--F+")],
            "F",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _z = 0n;
          let _a = [0n];
          _toDo_3(
            0n,
            _hyphenMinus_2(_self, 1n),
            sl.annotateFunction(function (_n) {
              /* Statements */
              _z = _plusSign_2(
                _z,
                _circumflexAccent_2(_Complex_2(0.0, 1.0), _hammingWeight_1(_n)),
              );
              return _addInPlace_2(_a, _z);
            }, ["n"]),
          );
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/4.pi -1/4.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'F' -> '+F--F+'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'F',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet z = 0;\n\t\t\t\t\tlet a = [0];\n\t\t\t\t\t0.toDo(self - 1) { :n |\n\t\t\t\t\t\tz := z + (0J1 ^ n.hammingWeight);\n\t\t\t\t\t\ta.add!(z)\n\t\t\t\t\t};\n\t\t\t\t\ta.realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "mcWortersPentigree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 5n)), _pi_1(_Fraction_2(-1n, 5n))],
      [_hyphenMinusGreaterThanSign_2("F", "+F++F----F--F++F++F-")],
      "F",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/5.pi -1/5.pi],\n\t\t\t[\n\t\t\t\t'F' -> '+F++F----F--F++F++F-'\n\t\t\t],\n\t\t\t'F',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "mcWortersPentigree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 5n)), _pi_1(_Fraction_2(-1n, 5n))],
      [_hyphenMinusGreaterThanSign_2("F", "+F++F----F--F++F++F-")],
      "F",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/5.pi -1/5.pi],\n\t\t\t[\n\t\t\t\t'F' -> '+F++F----F--F++F++F-'\n\t\t\t],\n\t\t\t'F',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "minkowskiCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _z = 0n;
    let _a = [_z];
    let _m = [0n, 1n, 0n, -1n, -1n, 0n, 1n, 0n];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 2n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        _z = _plusSign_2(
          _z,
          _circumflexAccent_2(
            _Complex_2(0.0, 1.0),
            _sum_2(
              _integerDigits_2(_n, 8n),
              sl.annotateFunction(function (_d) {
                /* Statements */
                return _at_2(_m, _plusSign_2(_d, 1n));
              }, ["d"]),
            ),
          ),
        );
        return _addInPlace_2(_a, _z);
      }, ["n"]),
    );
    return _realImaginary_1(_a);
  }, ["self"]),
  "{ :self |\n\t\tlet z = 0;\n\t\tlet a = [z];\n\t\tlet m = [0 1 0 -1 -1 0 1 0];\n\t\t0.toDo(self - 2) { :n |\n\t\t\tz := z + (1I ^ n.integerDigits(8).sum { :d | m[d + 1] });\n\t\t\ta.add!(z)\n\t\t};\n\t\ta.realImaginary\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "minkowskiCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _z = 0n;
    let _a = [_z];
    let _m = [0n, 1n, 0n, -1n, -1n, 0n, 1n, 0n];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 2n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        _z = _plusSign_2(
          _z,
          _circumflexAccent_2(
            _Complex_2(0.0, 1.0),
            _sum_2(
              _integerDigits_2(_n, 8n),
              sl.annotateFunction(function (_d) {
                /* Statements */
                return _at_2(_m, _plusSign_2(_d, 1n));
              }, ["d"]),
            ),
          ),
        );
        return _addInPlace_2(_a, _z);
      }, ["n"]),
    );
    return _realImaginary_1(_a);
  }, ["self"]),
  "{ :self |\n\t\tlet z = 0;\n\t\tlet a = [z];\n\t\tlet m = [0 1 0 -1 -1 0 1 0];\n\t\t0.toDo(self - 2) { :n |\n\t\t\tz := z + (1I ^ n.integerDigits(8).sum { :d | m[d + 1] });\n\t\t\ta.add!(z)\n\t\t};\n\t\ta.realImaginary\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "mooreCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("L", "-RF+LFL+FR-"),
        _hyphenMinusGreaterThanSign_2("R", "+LF-RFR-FL+"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "LFL+F+LFL",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/2.pi -1/2.pi],\n\t\t\t[\n\t\t\t\t'L' -> '-RF+LFL+FR-',\n\t\t\t\t'R' -> '+LF-RFR-FL+',\n\t\t\t\t'F' -> 'F'\n\t\t\t],\n\t\t\t'LFL+F+LFL',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "mooreCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("L", "-RF+LFL+FR-"),
        _hyphenMinusGreaterThanSign_2("R", "+LF-RFR-FL+"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "LFL+F+LFL",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/2.pi -1/2.pi],\n\t\t\t[\n\t\t\t\t'L' -> '-RF+LFL+FR-',\n\t\t\t\t'R' -> '+LF-RFR-FL+',\n\t\t\t\t'F' -> 'F'\n\t\t\t],\n\t\t\t'LFL+F+LFL',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "peanoCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "XFYFX+F+YFXFY-F-XFYFX"),
        _hyphenMinusGreaterThanSign_2("Y", "YFXFY-F-XFYFX+F+YFXFY"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "X",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/2.pi -1/2.pi],\n\t\t\t[\n\t\t\t\t'X' -> 'XFYFX+F+YFXFY-F-XFYFX',\n\t\t\t\t'Y' -> 'YFXFY-F-XFYFX+F+YFXFY',\n\t\t\t\t'F' -> 'F'\n\t\t\t],\n\t\t\t'X',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "peanoCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "XFYFX+F+YFXFY-F-XFYFX"),
        _hyphenMinusGreaterThanSign_2("Y", "YFXFY-F-XFYFX+F+YFXFY"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "X",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/2.pi -1/2.pi],\n\t\t\t[\n\t\t\t\t'X' -> 'XFYFX+F+YFXFY-F-XFYFX',\n\t\t\t\t'Y' -> 'YFXFY-F-XFYFX+F+YFXFY',\n\t\t\t\t'F' -> 'F'\n\t\t\t],\n\t\t\t'X',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "pentadentriteCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(2n, 5n)), _pi_1(_Fraction_2(-2n, 5n))],
      [_hyphenMinusGreaterThanSign_2("F", "F+F-F--F+F+F")],
      "F",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[2/5.pi -2/5.pi],\n\t\t\t[\n\t\t\t\t'F' -> 'F+F-F--F+F+F'\n\t\t\t],\n\t\t\t'F',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "pentadentriteCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(2n, 5n)), _pi_1(_Fraction_2(-2n, 5n))],
      [_hyphenMinusGreaterThanSign_2("F", "F+F-F--F+F+F")],
      "F",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[2/5.pi -2/5.pi],\n\t\t\t[\n\t\t\t\t'F' -> 'F+F-F--F+F+F'\n\t\t\t],\n\t\t\t'F',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "sierpinskiArrowheadCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
            [
              _hyphenMinusGreaterThanSign_2("X", "YF+XF+Y"),
              _hyphenMinusGreaterThanSign_2("Y", "XF-YF-X"),
              _hyphenMinusGreaterThanSign_2("F", "F"),
            ],
            "YF",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _dz = [
            1n,
            _Complex_2(0.0, 1.0),
            _Complex_2(-1.0, 1.0),
            -1n,
            _Complex_2(0.0, -1.0),
            _Complex_2(1.0, -1.0),
          ];
          let _k = _size_1(_dz);
          let _z = 0n;
          let _d = 0n;
          let _n = -1n;
          let _a = [];
          let _move_0 = sl.annotateFunction(function () {
            /* Statements */
            _z = _plusSign_2(
              _z,
              _at_2(_dz, _plusSign_2(1n, _percentSign_2(_d, _k))),
            );
            return _addInPlace_2(_a, _z);
          }, []);
          sl.splArityCheck(_move_0, 0, "Initializer: _move_0");
          let _x_1 = sl.annotateFunction(function (_r) {
            /* Statements */
            _r = _hyphenMinus_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_r, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _y_1(_r);
                _move_0();
                _d = _plusSign_2(_d, 1n);
                _x_1(_r);
                _move_0();
                _d = _plusSign_2(_d, 1n);
                return _y_1(_r);
              }, []),
            );
          }, ["r"]);
          sl.splArityCheck(_x_1, 1, "Initializer: _x_1");
          let _y_1 = sl.annotateFunction(function (_r) {
            /* Statements */
            _r = _hyphenMinus_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_r, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _x_1(_r);
                _move_0();
                _d = _hyphenMinus_2(_d, 1n);
                _y_1(_r);
                _move_0();
                _d = _hyphenMinus_2(_d, 1n);
                return _x_1(_r);
              }, []),
            );
          }, ["r"]);
          sl.splArityCheck(_y_1, 1, "Initializer: _y_1");
          _addInPlace_2(_a, _z);
          _x_1(_self);
          _move_0();
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/3.pi -1/3.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'X' -> 'YF+XF+Y',\n\t\t\t\t\t\t\t'Y' -> 'XF-YF-X',\n\t\t\t\t\t\t\t'F' -> 'F'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'YF',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet dz = [1 0J1 -1J1 -1 0J-1 1J-1];\n\t\t\t\t\tlet k = dz.size;\n\t\t\t\t\tlet z = 0;\n\t\t\t\t\tlet d = 0;\n\t\t\t\t\tlet n = -1;\n\t\t\t\t\tlet a = [];\n\t\t\t\t\tlet move = {\n\t\t\t\t\t\tz := z + dz[1 + (d % k)];\n\t\t\t\t\t\ta.add!(z)\n\t\t\t\t\t};\n\t\t\t\t\tlet x = { :r |\n\t\t\t\t\t\tr := r - 1;\n\t\t\t\t\t\t(r >= 0).ifTrue {\n\t\t\t\t\t\t\ty(r);\n\t\t\t\t\t\t\tmove();\n\t\t\t\t\t\t\td := d + 1;\n\t\t\t\t\t\t\tx(r);\n\t\t\t\t\t\t\tmove();\n\t\t\t\t\t\t\td := d + 1;\n\t\t\t\t\t\t\ty(r)\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\tlet y = { :r |\n\t\t\t\t\t\tr := r - 1;\n\t\t\t\t\t\t(r >= 0).ifTrue {\n\t\t\t\t\t\t\tx(r);\n\t\t\t\t\t\t\tmove();\n\t\t\t\t\t\t\td := d - 1;\n\t\t\t\t\t\t\ty(r);\n\t\t\t\t\t\t\tmove();\n\t\t\t\t\t\t\td := d - 1;\n\t\t\t\t\t\t\tx(r)\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\ta.add!(z);\n\t\t\t\t\tx(self);\n\t\t\t\t\tmove();\n\t\t\t\t\ta.realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "sierpinskiArrowheadCurve",
  ["self", "method"],
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
            [
              _hyphenMinusGreaterThanSign_2("X", "YF+XF+Y"),
              _hyphenMinusGreaterThanSign_2("Y", "XF-YF-X"),
              _hyphenMinusGreaterThanSign_2("F", "F"),
            ],
            "YF",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _dz = [
            1n,
            _Complex_2(0.0, 1.0),
            _Complex_2(-1.0, 1.0),
            -1n,
            _Complex_2(0.0, -1.0),
            _Complex_2(1.0, -1.0),
          ];
          let _k = _size_1(_dz);
          let _z = 0n;
          let _d = 0n;
          let _n = -1n;
          let _a = [];
          let _move_0 = sl.annotateFunction(function () {
            /* Statements */
            _z = _plusSign_2(
              _z,
              _at_2(_dz, _plusSign_2(1n, _percentSign_2(_d, _k))),
            );
            return _addInPlace_2(_a, _z);
          }, []);
          sl.splArityCheck(_move_0, 0, "Initializer: _move_0");
          let _x_1 = sl.annotateFunction(function (_r) {
            /* Statements */
            _r = _hyphenMinus_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_r, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _y_1(_r);
                _move_0();
                _d = _plusSign_2(_d, 1n);
                _x_1(_r);
                _move_0();
                _d = _plusSign_2(_d, 1n);
                return _y_1(_r);
              }, []),
            );
          }, ["r"]);
          sl.splArityCheck(_x_1, 1, "Initializer: _x_1");
          let _y_1 = sl.annotateFunction(function (_r) {
            /* Statements */
            _r = _hyphenMinus_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_r, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _x_1(_r);
                _move_0();
                _d = _hyphenMinus_2(_d, 1n);
                _y_1(_r);
                _move_0();
                _d = _hyphenMinus_2(_d, 1n);
                return _x_1(_r);
              }, []),
            );
          }, ["r"]);
          sl.splArityCheck(_y_1, 1, "Initializer: _y_1");
          _addInPlace_2(_a, _z);
          _x_1(_self);
          _move_0();
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
  "{ :self :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t'F'.simpleLindenmayerSystem(\n\t\t\t\t\t\t[1/3.pi -1/3.pi],\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t'X' -> 'YF+XF+Y',\n\t\t\t\t\t\t\t'Y' -> 'XF-YF-X',\n\t\t\t\t\t\t\t'F' -> 'F'\n\t\t\t\t\t\t],\n\t\t\t\t\t\t'YF',\n\t\t\t\t\t\tself\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet dz = [1 0J1 -1J1 -1 0J-1 1J-1];\n\t\t\t\t\tlet k = dz.size;\n\t\t\t\t\tlet z = 0;\n\t\t\t\t\tlet d = 0;\n\t\t\t\t\tlet n = -1;\n\t\t\t\t\tlet a = [];\n\t\t\t\t\tlet move = {\n\t\t\t\t\t\tz := z + dz[1 + (d % k)];\n\t\t\t\t\t\ta.add!(z)\n\t\t\t\t\t};\n\t\t\t\t\tlet x = { :r |\n\t\t\t\t\t\tr := r - 1;\n\t\t\t\t\t\t(r >= 0).ifTrue {\n\t\t\t\t\t\t\ty(r);\n\t\t\t\t\t\t\tmove();\n\t\t\t\t\t\t\td := d + 1;\n\t\t\t\t\t\t\tx(r);\n\t\t\t\t\t\t\tmove();\n\t\t\t\t\t\t\td := d + 1;\n\t\t\t\t\t\t\ty(r)\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\tlet y = { :r |\n\t\t\t\t\t\tr := r - 1;\n\t\t\t\t\t\t(r >= 0).ifTrue {\n\t\t\t\t\t\t\tx(r);\n\t\t\t\t\t\t\tmove();\n\t\t\t\t\t\t\td := d - 1;\n\t\t\t\t\t\t\ty(r);\n\t\t\t\t\t\t\tmove();\n\t\t\t\t\t\t\td := d - 1;\n\t\t\t\t\t\t\tx(r)\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\ta.add!(z);\n\t\t\t\t\tx(self);\n\t\t\t\t\tmove();\n\t\t\t\t\ta.realImaginary\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "sierpinskiCarpet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 1n, 1n], [1n, 0n, 1n], [
            1n,
            1n,
            1n,
          ]]),
          _hyphenMinusGreaterThanSign_2(0n, [[0n, 0n, 0n], [0n, 0n, 0n], [
            0n,
            0n,
            0n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\t1 -> [1 1 1; 1 0 1; 1 1 1],\n\t\t\t0 -> [0 0 0; 0 0 0; 0 0 0]\n\t\t]\n\t\t.substitutionSystem([[1]], self)\n\t\t.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "sierpinskiCarpet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 1n, 1n], [1n, 0n, 1n], [
            1n,
            1n,
            1n,
          ]]),
          _hyphenMinusGreaterThanSign_2(0n, [[0n, 0n, 0n], [0n, 0n, 0n], [
            0n,
            0n,
            0n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\t1 -> [1 1 1; 1 0 1; 1 1 1],\n\t\t\t0 -> [0 0 0; 0 0 0; 0 0 0]\n\t\t]\n\t\t.substitutionSystem([[1]], self)\n\t\t.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "sierpinskiCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "FG",
      [_pi_1(_Fraction_2(1n, 4n)), _pi_1(_Fraction_2(-1n, 4n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "XF+G+XF--F--XF+G+X"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
        _hyphenMinusGreaterThanSign_2("G", "G"),
      ],
      "F--XF--F--XF",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'FG'.simpleLindenmayerSystem(\n\t\t\t[1/4.pi -1/4.pi],\n\t\t\t[\n\t\t\t\t'X' -> 'XF+G+XF--F--XF+G+X',\n\t\t\t\t'F' -> 'F',\n\t\t\t\t'G' -> 'G'\n\t\t\t],\n\t\t\t'F--XF--F--XF',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "sierpinskiCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "FG",
      [_pi_1(_Fraction_2(1n, 4n)), _pi_1(_Fraction_2(-1n, 4n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "XF+G+XF--F--XF+G+X"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
        _hyphenMinusGreaterThanSign_2("G", "G"),
      ],
      "F--XF--F--XF",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'FG'.simpleLindenmayerSystem(\n\t\t\t[1/4.pi -1/4.pi],\n\t\t\t[\n\t\t\t\t'X' -> 'XF+G+XF--F--XF+G+X',\n\t\t\t\t'F' -> 'F',\n\t\t\t\t'G' -> 'G'\n\t\t\t],\n\t\t\t'F--XF--F--XF',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "sierpinskiSieve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(-1n, 3n)), _pi_1(_Fraction_2(1n, 3n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "--FXF++FXF++FXF--"),
        _hyphenMinusGreaterThanSign_2("F", "FF"),
      ],
      "FXF--FF--FF",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[-1/3.pi 1/3.pi],\n\t\t\t[\n\t\t\t\t'X' -> '--FXF++FXF++FXF--',\n\t\t\t\t'F' -> 'FF'\n\t\t\t],\n\t\t\t'FXF--FF--FF',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "sierpinskiSieve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(-1n, 3n)), _pi_1(_Fraction_2(1n, 3n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "--FXF++FXF++FXF--"),
        _hyphenMinusGreaterThanSign_2("F", "FF"),
      ],
      "FXF--FF--FF",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[-1/3.pi 1/3.pi],\n\t\t\t[\n\t\t\t\t'X' -> '--FXF++FXF++FXF--',\n\t\t\t\t'F' -> 'FF'\n\t\t\t],\n\t\t\t'FXF--FF--FF',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "vicsekCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [_hyphenMinusGreaterThanSign_2("F", "F-F+F+F-F")],
      "F-F-F-F",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/2.pi -1/2.pi],\n\t\t\t[\n\t\t\t\t'F' -> 'F-F+F+F-F'\n\t\t\t],\n\t\t\t'F-F-F-F',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "vicsekCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [_hyphenMinusGreaterThanSign_2("F", "F-F+F+F-F")],
      "F-F-F-F",
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\t'F'.simpleLindenmayerSystem(\n\t\t\t[1/2.pi -1/2.pi],\n\t\t\t[\n\t\t\t\t'F' -> 'F-F+F+F-F'\n\t\t\t],\n\t\t\t'F-F-F-F',\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "wunderlichCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _s = [
      0n,
      1n,
      2n,
      _Complex_2(2.0, 1.0),
      _Complex_2(1.0, 1.0),
      _Complex_2(0.0, 1.0),
      _Complex_2(0.0, 2.0),
      _Complex_2(1.0, 2.0),
      _Complex_2(2.0, 2.0),
    ];
    let _w = _collect_2(
      _s,
      sl.annotateFunction(function (_z) {
        /* Statements */
        return _plusSign_2(_imaginary_1(_z), _I_1(_real_1(_z)));
      }, ["z"]),
    );
    let _r = [0n, 1n, 0n, 3n, 2n, 3n, 0n, 1n, 0n];
    return _toCollect_3(
      1n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _d = _if_3(
          _greaterThanSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _reverse_1(_integerDigits_2(_hyphenMinus_2(_n, 1n), 9n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [0n];
          }, []),
        );
        let _z = _at_2(_s, _plusSign_2(1n, _at_2(_d, 1n)));
        _toDo_3(
          2n,
          _size_1(_d),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _c = _asterisk_2(
              _solidus_2(
                _hyphenMinus_2(
                  _circumflexAccent_2(3n, _hyphenMinus_2(_i, 1n)),
                  1n,
                ),
                2n,
              ),
              _Complex_2(1.0, 1.0),
            );
            return _z = _plusSign_2(
              _plusSign_2(
                _asterisk_2(
                  _circumflexAccent_2(3n, _hyphenMinus_2(_i, 1n)),
                  _at_2(_w, _plusSign_2(1n, _at_2(_d, _i))),
                ),
                _c,
              ),
              _asterisk_2(
                _hyphenMinus_2(_z, _c),
                _circumflexAccent_2(
                  _Complex_2(0.0, 1.0),
                  _at_2(_r, _plusSign_2(1n, _at_2(_d, _i))),
                ),
              ),
            );
          }, ["i"]),
        );
        return _realImaginary_1(_z);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet s = [0 1 2 2J1 1J1 0J1 0J2 1J2 2J2];\n\t\tlet w = s.collect { :z |\n\t\t\tz.imaginary + z.real.I\n\t\t};\n\t\tlet r = [0 1 0 3 2 3 0 1 0];\n\t\t1.toCollect(self) { :n |\n\t\t\tlet d = (n > 1).if {\n\t\t\t\t(n - 1).integerDigits(9).reverse\n\t\t\t} {\n\t\t\t\t[0]\n\t\t\t};\n\t\t\tlet z = s[1 + d[1]];\n\t\t\t2.toDo(d.size) { :i |\n\t\t\t\tlet c = (3 ^ (i - 1) - 1) / 2 * 1J1;\n\t\t\t\tz := 3 ^ (i - 1) * w[1 + d[i]] + c + ((z - c) * (0J1 ^ r[1 + d[i]]))\n\t\t\t};\n\t\t\tz.realImaginary\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "wunderlichCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _s = [
      0n,
      1n,
      2n,
      _Complex_2(2.0, 1.0),
      _Complex_2(1.0, 1.0),
      _Complex_2(0.0, 1.0),
      _Complex_2(0.0, 2.0),
      _Complex_2(1.0, 2.0),
      _Complex_2(2.0, 2.0),
    ];
    let _w = _collect_2(
      _s,
      sl.annotateFunction(function (_z) {
        /* Statements */
        return _plusSign_2(_imaginary_1(_z), _I_1(_real_1(_z)));
      }, ["z"]),
    );
    let _r = [0n, 1n, 0n, 3n, 2n, 3n, 0n, 1n, 0n];
    return _toCollect_3(
      1n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _d = _if_3(
          _greaterThanSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _reverse_1(_integerDigits_2(_hyphenMinus_2(_n, 1n), 9n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [0n];
          }, []),
        );
        let _z = _at_2(_s, _plusSign_2(1n, _at_2(_d, 1n)));
        _toDo_3(
          2n,
          _size_1(_d),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _c = _asterisk_2(
              _solidus_2(
                _hyphenMinus_2(
                  _circumflexAccent_2(3n, _hyphenMinus_2(_i, 1n)),
                  1n,
                ),
                2n,
              ),
              _Complex_2(1.0, 1.0),
            );
            return _z = _plusSign_2(
              _plusSign_2(
                _asterisk_2(
                  _circumflexAccent_2(3n, _hyphenMinus_2(_i, 1n)),
                  _at_2(_w, _plusSign_2(1n, _at_2(_d, _i))),
                ),
                _c,
              ),
              _asterisk_2(
                _hyphenMinus_2(_z, _c),
                _circumflexAccent_2(
                  _Complex_2(0.0, 1.0),
                  _at_2(_r, _plusSign_2(1n, _at_2(_d, _i))),
                ),
              ),
            );
          }, ["i"]),
        );
        return _realImaginary_1(_z);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet s = [0 1 2 2J1 1J1 0J1 0J2 1J2 2J2];\n\t\tlet w = s.collect { :z |\n\t\t\tz.imaginary + z.real.I\n\t\t};\n\t\tlet r = [0 1 0 3 2 3 0 1 0];\n\t\t1.toCollect(self) { :n |\n\t\t\tlet d = (n > 1).if {\n\t\t\t\t(n - 1).integerDigits(9).reverse\n\t\t\t} {\n\t\t\t\t[0]\n\t\t\t};\n\t\t\tlet z = s[1 + d[1]];\n\t\t\t2.toDo(d.size) { :i |\n\t\t\t\tlet c = (3 ^ (i - 1) - 1) / 2 * 1J1;\n\t\t\t\tz := 3 ^ (i - 1) * w[1 + d[i]] + c + ((z - c) * (0J1 ^ r[1 + d[i]]))\n\t\t\t};\n\t\t\tz.realImaginary\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "zOrderCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _b = _integerDigits_2(_n, 2n);
        let _k = _size_1(_b);
        let __SplVar2 = _assertIsOfSize_2(
          _deinterleave_2(
            _padLeft_3(_b, [_plusSign_2(_k, _percentSign_2(_k, 2n))], 0n),
            2n,
          ),
          2n,
        );
        let _y = _at_2(__SplVar2, 1n);
        let _x = _at_2(__SplVar2, 2n);
        return _collect_2(
          [_x, _y],
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _fromDigits_2(_each, 2n);
          }, ["each"]),
        );
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0.toCollect(self - 1) { :n |\n\t\t\tlet b = n.integerDigits(2);\n\t\t\tlet k = b.size;\n\t\t\tlet [y, x] = b.padLeft([k + (k % 2)], 0).deinterleave(2);\n\t\t\t[x, y].collect { :each |\n\t\t\t\teach.fromDigits(2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FractalCurve",
  "zOrderCurve",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _b = _integerDigits_2(_n, 2n);
        let _k = _size_1(_b);
        let __SplVar2 = _assertIsOfSize_2(
          _deinterleave_2(
            _padLeft_3(_b, [_plusSign_2(_k, _percentSign_2(_k, 2n))], 0n),
            2n,
          ),
          2n,
        );
        let _y = _at_2(__SplVar2, 1n);
        let _x = _at_2(__SplVar2, 2n);
        return _collect_2(
          [_x, _y],
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _fromDigits_2(_each, 2n);
          }, ["each"]),
        );
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0.toCollect(self - 1) { :n |\n\t\t\tlet b = n.integerDigits(2);\n\t\t\tlet k = b.size;\n\t\t\tlet [y, x] = b.padLeft([k + (k % 2)], 0).deinterleave(2);\n\t\t\t[x, y].collect { :each |\n\t\t\t\teach.fromDigits(2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "riemannFunction",
  ["x", "a", "n"],
  sl.annotateFunction(function (_x, _a, _n) {
    /* Statements */
    return _sum_2(
      _to_2(1.0, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _circumflexAccent_2(_i, _a);
        return _solidus_2(_sin_1(_asterisk_2(_j, _x)), _j);
      }, ["i"]),
    );
  }, ["x", "a", "n"]),
  "{ :x :a :n |\n\t\t1.0.to(n).sum { :i |\n\t\t\tlet j = i ^ a;\n\t\t\tsin(j * x) / j\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "riemannFunction",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _riemannFunction_3(_x, 2.0, 100.0);
  }, ["x"]),
  "{ :x |\n\t\tx.riemannFunction(2.0, 100.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "weierstrassFunction",
  ["x", "a", "b", "n"],
  sl.annotateFunction(function (_x, _a, _b, _n) {
    /* Statements */
    return _sum_1(_toCollect_3(
      0.0,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _asterisk_2(
          _circumflexAccent_2(_a, _i),
          _cos_1(_asterisk_2(_circumflexAccent_2(_b, _i), _pi_1(_x))),
        );
      }, ["i"]),
    ));
  }, ["x", "a", "b", "n"]),
  "{ :x :a :b :n |\n\t\t0.0.toCollect(n) { :i |\n\t\t\t(a ^ i) * ((b ^ i) * x.pi).cos\n\t\t}.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "takagiFunction",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _s_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      let _d = _hyphenMinus_2(_x, _floor_1(_x));
      return _min_2(_d, _hyphenMinus_2(1n, _d));
    }, ["x"]);
    sl.splArityCheck(_s_1, 1, "Initializer: _s_1");
    return _sum_2(
      _to_2(0n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(
          _s_1(_asterisk_2(_x, _circumflexAccent_2(2n, _i))),
          _circumflexAccent_2(2n, _i),
        );
      }, ["i"]),
    );
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet s = { :x |\n\t\t\tlet d = x - floor(x);\n\t\t\tmin(d, 1 - d)\n\t\t};\n\t\t0.to(n - 1).sum { :i |\n\t\t\ts(x * (2 ^ i)) / (2 ^ i)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FractalCurve",
  "takagiFunction",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _s_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      let _d = _hyphenMinus_2(_x, _floor_1(_x));
      return _min_2(_d, _hyphenMinus_2(1n, _d));
    }, ["x"]);
    sl.splArityCheck(_s_1, 1, "Initializer: _s_1");
    return _sum_2(
      _to_2(0n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(
          _s_1(_asterisk_2(_x, _circumflexAccent_2(2n, _i))),
          _circumflexAccent_2(2n, _i),
        );
      }, ["i"]),
    );
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet s = { :x |\n\t\t\tlet d = x - floor(x);\n\t\t\tmin(d, 1 - d)\n\t\t};\n\t\t0.to(n - 1).sum { :i |\n\t\t\ts(x * (2 ^ i)) / (2 ^ i)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FractalCurve",
  "takagiFunction",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _takagiFunction_2(_x, 100n);
  }, ["x"]),
  "{ :x |\n\t\ttakagiFunction(x, 100)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FractalCurve",
  "takagiFunction",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _takagiFunction_2(_x, 100n);
  }, ["x"]),
  "{ :x |\n\t\ttakagiFunction(x, 100)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "FractalCurve",
  "riemannFunction",
  ["x", "a", "n"],
  sl.annotateFunction(function (_x, _a, _n) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(
          _exp_1(
            _asterisk_2(
              _asterisk_2(
                _pi_1(_Complex_2(0.0, 1.0)),
                _circumflexAccent_2(_i, _a),
              ),
              _x,
            ),
          ),
          _pi_1(_circumflexAccent_2(_i, _a)),
        );
      }, ["i"]),
    );
  }, ["x", "a", "n"]),
  "{ :x :a :n |\n\t\t1.to(n).sum { :i |\n\t\t\t(0J1.pi * (i ^ a) * x).exp / (i ^ a).pi\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "FractalCurve",
  "riemannFunction",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _riemannFunction_3(_x, 2n, 100n);
  }, ["x"]),
  "{ :x |\n\t\tx.riemannFunction(2, 100)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FractalCurve",
  "takagiFunction",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _takagiFunction_2(_each, _k);
      }, ["each"]),
    );
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.collect { :each |\n\t\t\teach.takagiFunction(k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FractalCurve",
  "takagiFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _takagiFunction_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(takagiFunction/1)\n\t}",
);
