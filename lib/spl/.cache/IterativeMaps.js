sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "bakersMap",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _alpha = 0.5;
    let _beta = _hyphenMinus_2(1.0, _alpha);
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar1, 1n);
      let _y = _at_2(__SplVar1, 2n);
      return _if_3(
        _lessThanSign_2(_y, _alpha),
        sl.annotateFunction(function () {
          /* Statements */
          return _percentSign_2(
            [_asterisk_2(_a, _x), _solidus_2(_y, _alpha)],
            1.0,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _percentSign_2([
            _plusSign_2(_hyphenMinus_2(1.0, _b), _asterisk_2(_b, _x)),
            _solidus_2(_hyphenMinus_2(_y, _alpha), _beta),
          ], 1.0);
        }, []),
      );
    }, ["v"]);
  }, ["a", "b"]),
  "{ :a :b |\n\t\tlet alpha = 0.5;\n\t\tlet beta = 1.0 - alpha;\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\t(y < alpha).if {\n\t\t\t\t[a * x, y / alpha] % 1.0\n\t\t\t} {\n\t\t\t\t[(1.0 - b) + (b * x), (y - alpha) / beta] % 1.0\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "bakersMap",
  ["c"],
  sl.annotateFunction(function (_c) {
    /* Statements */
    return _bakersMap_2(_c, _c);
  }, ["c"]),
  "{ :c |\n\t\tbakersMap(c, c)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "circleMap",
  ["k", "omega"],
  sl.annotateFunction(function (_k, _omega) {
    /* Statements */
    let _a = _solidus_2(_k, _pi_1(2.0));
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      return _percentSign_2(
        _hyphenMinus_2(
          _plusSign_2(_theta, _omega),
          _asterisk_2(_a, _sin_1(_asterisk_2(_pi_1(2.0), _theta))),
        ),
        1.0,
      );
    }, ["theta"]);
  }, ["k", "omega"]),
  "{ :k :omega |\n\t\tlet a = k / 2.0.pi;\n\t\t{ :theta |\n\t\t\t(theta + omega - (a * (2.0.pi * theta).sin)) % 1.0\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "cuspMap",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _hyphenMinus_2(1.0, _asterisk_2(2.0, _sqrt_1(_abs_1(_x))));
  }, ["x"]),
  "{ :x |\n\t\t1.0 - (2.0 * x.abs.sqrt)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "deJongMap",
  ["a", "b", "c", "d"],
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar2 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar2, 1n);
      let _y = _at_2(__SplVar2, 2n);
      return [
        _hyphenMinus_2(
          _sin_1(_asterisk_2(_a, _y)),
          _cos_1(_asterisk_2(_b, _x)),
        ),
        _hyphenMinus_2(
          _sin_1(_asterisk_2(_c, _x)),
          _cos_1(_asterisk_2(_d, _y)),
        ),
      ];
    }, ["v"]);
  }, ["a", "b", "c", "d"]),
  "{ :a :b :c :d |\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\t[\n\t\t\t\t(a * y).sin - (b * x).cos,\n\t\t\t\t(c * x).sin - (d * y).cos\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "duffingMap",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar3 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar3, 1n);
      let _y = _at_2(__SplVar3, 2n);
      return [
        _y,
        _hyphenMinus_2(
          _hyphenMinus_2(_asterisk_2(_a, _y), _asterisk_2(_b, _x)),
          _asterisk_2(_asterisk_2(_y, _y), _y),
        ),
      ];
    }, ["v"]);
  }, ["a", "b"]),
  "{ :a :b |\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\t[\n\t\t\t\ty,\n\t\t\t\t(a * y) - (b * x) - (y * y * y)\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "dyadicMap",
  ["beta"],
  sl.annotateFunction(function (_beta) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _percentSign_2(_asterisk_2(_beta, _x), 1.0);
    }, ["x"]);
  }, ["beta"]),
  "{ :beta |\n\t\t{ :x |\n\t\t\t(beta * x) % 1.0\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "gaussIteratedMap",
  ["alpha", "beta"],
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _plusSign_2(
        _exp_1(_asterisk_2(_negate_1(_alpha), _square_1(_x))),
        _beta,
      );
    }, ["x"]);
  }, ["alpha", "beta"]),
  "{ :alpha :beta |\n\t\t{ :x |\n\t\t\t(-alpha * x.square).exp + beta\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "henonAreaPreservingMap",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _s = _sin_1(_a);
    let _c = _cos_1(_a);
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar4 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar4, 1n);
      let _y = _at_2(__SplVar4, 2n);
      let _m = _hyphenMinus_2(_y, _asterisk_2(_x, _x));
      return [
        _hyphenMinus_2(_asterisk_2(_x, _c), _asterisk_2(_m, _s)),
        _plusSign_2(_asterisk_2(_x, _s), _asterisk_2(_m, _c)),
      ];
    }, ["v"]);
  }, ["a"]),
  "{ :a |\n\t\tlet s = a.sin;\n\t\tlet c = a.cos;\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\tlet m = y - (x * x);\n\t\t\t[\n\t\t\t\t(x * c) - (m * s),\n\t\t\t\t(x * s) + (m * c)\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "henonMap",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar5 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar5, 1n);
      let _y = _at_2(__SplVar5, 2n);
      return [
        _hyphenMinus_2(
          _plusSign_2(_y, 1.0),
          _asterisk_2(_asterisk_2(_a, _x), _x),
        ),
        _asterisk_2(_b, _x),
      ];
    }, ["v"]);
  }, ["a", "b"]),
  "{ :a :b |\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\t[\n\t\t\t\ty + 1.0 - (a * x * x),\n\t\t\t\tb * x\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "ikedaMap",
  ["u"],
  sl.annotateFunction(function (_u) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar6 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar6, 1n);
      let _y = _at_2(__SplVar6, 2n);
      let _t = _hyphenMinus_2(
        0.4,
        _solidus_2(
          6.0,
          _plusSign_2(_plusSign_2(1.0, _square_1(_x)), _square_1(_y)),
        ),
      );
      return [
        _plusSign_2(
          1n,
          _asterisk_2(
            _u,
            _hyphenMinus_2(
              _asterisk_2(_x, _cos_1(_t)),
              _asterisk_2(_y, _sin_1(_t)),
            ),
          ),
        ),
        _asterisk_2(
          _u,
          _plusSign_2(_asterisk_2(_x, _sin_1(_t)), _asterisk_2(_y, _cos_1(_t))),
        ),
      ];
    }, ["v"]);
  }, ["u"]),
  "{ :u |\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\tlet t = 0.4 - (6.0 / (1.0 + x.square + y.square));\n\t\t\t[\n\t\t\t\t1 + (u * ((x * t.cos) - (y * t.sin))),\n\t\t\t\tu * ((x * t.sin) + (y * t.cos))\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "katsuraFukudaMap",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _a = _asterisk_2(
        _asterisk_2(_asterisk_2(4.0, _x), _hyphenMinus_2(1.0, _x)),
        _hyphenMinus_2(1.0, _asterisk_2(_square_1(_k), _x)),
      );
      let _b = _square_1(
        _hyphenMinus_2(1.0, _asterisk_2(_square_1(_k), _square_1(_x))),
      );
      return _solidus_2(_a, _b);
    }, ["x"]);
  }, ["k"]),
  "{ :k |\n\t\t{ :x |\n\t\t\tlet a = 4.0 * x * (1.0 - x) * (1.0 - (k.square * x));\n\t\t\tlet b = (1.0 - (k.square * x.square)).square;\n\t\t\ta / b\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "logisticMap",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _asterisk_2(_asterisk_2(_r, _x), _hyphenMinus_2(1.0, _x));
    }, ["x"]);
  }, ["r"]),
  "{ :r |\n\t\t{ :x |\n\t\t\tr * x * (1.0 - x)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "loziMap",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar7 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar7, 1n);
      let _y = _at_2(__SplVar7, 2n);
      return [
        _plusSign_2(_hyphenMinus_2(1.0, _asterisk_2(_a, _abs_1(_x))), _y),
        _asterisk_2(_b, _x),
      ];
    }, ["v"]);
  }, ["a", "b"]),
  "{ :a :b |\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\t[\n\t\t\t\t1.0 - (a * x.abs) + y,\n\t\t\t\tb * x\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "martinMap",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar8 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar8, 1n);
      let _y = _at_2(__SplVar8, 2n);
      return [
        _hyphenMinus_2(
          _y,
          _asterisk_2(
            _sign_1(_x),
            _sqrt_1(_abs_1(_hyphenMinus_2(_asterisk_2(_b, _x), _c))),
          ),
        ),
        _hyphenMinus_2(_a, _x),
      ];
    }, ["v"]);
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\t[\n\t\t\t\ty - (x.sign * (b * x - c).abs.sqrt),\n\t\t\t\ta - x\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "procacciaSchuster",
  ["u"],
  sl.annotateFunction(function (_u) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _percentSign_2(
        _plusSign_2(_x, _asterisk_2(_u, _square_1(_x))),
        1.0,
      );
    }, ["x"]);
  }, ["u"]),
  "{ :u |\n\t\t{ :x |\n\t\t\t(x + (u * x.square)) % 1.0\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "rulkovMap",
  ["alpha", "mu", "sigma"],
  sl.annotateFunction(function (_alpha, _mu, _sigma) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar9 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar9, 1n);
      let _y = _at_2(__SplVar9, 2n);
      return [
        _plusSign_2(_solidus_2(_alpha, _plusSign_2(1.0, _square_1(_x))), _y),
        _hyphenMinus_2(_y, _asterisk_2(_mu, _hyphenMinus_2(_x, _sigma))),
      ];
    }, ["v"]);
  }, ["alpha", "mu", "sigma"]),
  "{ :alpha :mu :sigma |\n\t\t{ :v |\n\t\t\tlet [x, y] = v;\n\t\t\t[\n\t\t\t\t(alpha / (1.0 + x.square)) + y,\n\t\t\t\ty - (mu * (x - sigma))\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "rulkovNonlinearFunction",
  ["alpha"],
  sl.annotateFunction(function (_alpha) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_x, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(_solidus_2(_alpha, _hyphenMinus_2(1.0, _x)), _y);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_x, _plusSign_2(_alpha, _y)),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(_alpha, _y);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return -1.0;
            }, []),
          );
        }, []),
      );
    }, ["x", "y"]);
  }, ["alpha"]),
  "{ :alpha |\n\t\t{ :x :y |\n\t\t\t(x <= 0.0).if {\n\t\t\t\talpha / (1.0 - x) + y\n\t\t\t} {\n\t\t\t\t(x < (alpha + y)).if {\n\t\t\t\t\talpha + y\n\t\t\t\t} {\n\t\t\t\t\t-1.0\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "standardMap",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar10 = _assertIsOfSize_2(_v, 2n);
      let _p = _at_2(__SplVar10, 1n);
      let _theta = _at_2(__SplVar10, 2n);
      let _pPrime = _percentSign_2(
        _plusSign_2(_p, _asterisk_2(_k, _sin_1(_theta))),
        _pi_1(2.0),
      );
      return [
        _pPrime,
        _percentSign_2(_plusSign_2(_theta, _pPrime), _pi_1(2.0)),
      ];
    }, ["v"]);
  }, ["k"]),
  "{ :k |\n\t\t{ :v |\n\t\t\tlet [p, theta] = v;\n\t\t\tlet pPrime = (p + (k * theta.sin)) % 2.0.pi;\n\t\t\t[pPrime, (theta + pPrime) % 2.0.pi]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IterativeMaps",
  "tentMap",
  ["mu"],
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_x, 0.5),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_mu, _x);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_mu, _hyphenMinus_2(1.0, _x));
        }, []),
      );
    }, ["x"]);
  }, ["mu"]),
  "{ :mu |\n\t\t{ :x |\n\t\t\t(x < 0.5).if {\n\t\t\t\tmu * x\n\t\t\t} {\n\t\t\t\tmu * (1.0 - x)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IterativeMaps",
  "gingerbreadmanMap",
  ["v"],
  sl.annotateFunction(function (_v) {
    /* Statements */
    let __SplVar11 = _assertIsOfSize_2(_v, 2n);
    let _x = _at_2(__SplVar11, 1n);
    let _y = _at_2(__SplVar11, 2n);
    return [_plusSign_2(_hyphenMinus_2(1.0, _y), _abs_1(_x)), _x];
  }, ["v"]),
  "{ :v |\n\t\tlet [x, y] = v;\n\t\t[\n\t\t\t1.0 - y + x.abs,\n\t\t\tx\n\t\t]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "IterativeMaps",
  "rulkovMap",
  ["k", "a", "b", "c"],
  sl.annotateFunction(function (_k, _a, _b, _c) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _rulkovMapA_3(_a, _b, _c);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          return _rulkovMapB_3(_a, _b, _c);
        }, []),
      ),
    ]);
  }, ["k", "a", "b", "c"]),
  "{ :k :a :b :c |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> { rulkovMapA(a, b, c) },\n\t\t\t\t'B' -> { rulkovMapB(a, b, c) }\n\t\t\t]\n\t\t)\n\t}",
);
