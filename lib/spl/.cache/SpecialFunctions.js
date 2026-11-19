sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "ellipticKFukushima",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Primitive */
    const m = sl.toFloat(_m);
    const D1 = 1.0 / 16.0, D2 = 1.0 / 32.0, D3 = 21.0 / 1024.0;
    const D4 = 31.0 / 2048.0, D5 = 6257.0 / 524288.0, D6 = 10293.0 / 1048576.0;
    const PIINV = 0.318309886;
    const mc = 1.0 - m;
    if (mc < 1.05e-8) {
      return 1.38629436 - 0.5 * Math.log(mc);
    }
    if (mc < 0.1) {
      const nome = mc *
        (D1 + mc * (D2 + mc * (D3 + mc * (D4 + mc * (D5 + mc * D6)))));
      const mx = mc - 0.05;
      const kkc = 1.59100345 +
        mx *
          (0.41600074 +
            mx * (0.24579151 + mx * (0.17948148 + mx * 0.14455606)));
      return -kkc * PIINV * Math.log(nome);
    }
    if (m <= 0.1) {
      const mx = m - 0.05;
      return 1.59100345 +
        mx *
          (0.41600074 +
            mx * (0.24579151 + mx * (0.17948148 + mx * 0.14455606)));
    }
    if (m <= 0.2) {
      const mx = m - 0.15;
      return 1.63525673 +
        mx *
          (0.47119063 +
            mx * (0.30972841 + mx * (0.25220831 + mx * 0.22672562)));
    }
    if (m <= 0.3) {
      const mx = m - 0.25;
      return 1.68575035 +
        mx *
          (0.54173185 +
            mx * (0.40152444 + mx * (0.36964247 + mx * 0.37606072)));
    }
    if (m <= 0.4) {
      const mx = m - 0.35;
      return 1.74435060 +
        mx *
          (0.63486428 +
            mx *
              (0.53984256 +
                mx * (0.57189271 + mx * (0.67029514 + mx * 0.83258659))));
    }
    if (m <= 0.5) {
      const mx = m - 0.45;
      return 1.81388394 +
        mx *
          (0.76316325 +
            mx *
              (0.76192861 +
                mx * (0.95107465 + mx * (1.31518067 + mx * 1.92856069))));
    }
    if (m <= 0.6) {
      const mx = m - 0.55;
      return 1.89892491 +
        mx *
          (0.95052179 +
            mx *
              (1.15107759 +
                mx * (1.75023911 + mx * (2.95267681 + mx * 5.28580040))));
    }
    if (m <= 0.7) {
      const mx = m - 0.65;
      return 2.00759840 +
        mx *
          (1.24845723 +
            mx *
              (1.92623466 +
                mx *
                  (3.75128964 +
                    mx * (8.11994455 + mx * (18.6657213 + mx * 44.6039248)))));
    }
    if (m <= 0.8) {
      const mx = m - 0.75;
      return 2.15651565 +
        mx *
          (1.79180564 +
            mx *
              (3.82675129 +
                mx *
                  (10.3867247 +
                    mx *
                      (31.4033141 +
                        mx *
                          (100.923704 +
                            mx * (337.326828 + mx * 1158.70793))))));
    }
    if (m <= 0.85) {
      const mx = m - 0.825;
      return 2.31812262 +
        mx *
          (2.61692015 +
            mx *
              (7.89793508 +
                mx *
                  (30.5023972 +
                    mx * (131.486937 + mx * (602.984764 + mx * 2877.02462)))));
    }
    const mx = m - 0.875;
    return 2.47359617 +
      mx *
        (3.72762424 +
          mx *
            (15.6073930 +
              mx *
                (84.1285084 +
                  mx *
                    (506.981820 +
                      mx *
                        (3252.27706 + mx * (21713.2424 + mx * 149037.045))))));
  }, ["m"]),
  "{ :m |\n\t\t/* https://observablehq.com/@dan-reznik/jacobi-elliptic-functions */\n\t\t<primitive:\n\t\tconst m = sl.toFloat(_m);\n\t\tconst D1 = 1.0 / 16.0, D2 = 1.0 / 32.0, D3 = 21.0 / 1024.0;\n\t\tconst D4 = 31.0 / 2048.0, D5 = 6257.0 / 524288.0, D6 = 10293.0 / 1048576.0;\n\t\tconst PIINV = 0.318309886;\n\t\tconst mc = 1.0 - m;\n\t\tif (mc < 1.05e-8) {\n\t\t\treturn 1.38629436 - 0.5 * Math.log(mc);\n\t\t}\n\t\tif (mc < 0.1) {\n\t\t\tconst nome = mc * (D1 + mc * (D2 + mc * (D3 + mc * (D4 + mc * (D5 + mc * D6)))))\n\t\t\tconst mx = mc - 0.05;\n\t\t\tconst kkc = 1.59100345 + mx * (0.41600074 + mx * (0.24579151 + mx * (0.17948148 + mx * 0.14455606)));\n\t\t\treturn -kkc * PIINV * Math.log(nome);\n\t\t}\n\t\tif (m <= 0.1) {\n\t\t\tconst mx = m - 0.05;\n\t\t\treturn 1.59100345 + mx * (0.41600074 + mx * (0.24579151 + mx * (0.17948148 + mx * 0.14455606)));\n\t\t}\n\t\tif (m <= 0.2) {\n\t\t\tconst mx = m - 0.15;\n\t\t\treturn 1.63525673 + mx * (0.47119063 + mx * (0.30972841 + mx * (0.25220831 + mx * 0.22672562)));\n\t\t}\n\t\tif (m <= 0.3) {\n\t\t\tconst mx = m - 0.25;\n\t\t\treturn 1.68575035 + mx * (0.54173185 + mx * (0.40152444 + mx * (0.36964247 + mx * 0.37606072)));\n\t\t}\n\t\tif (m <= 0.4) {\n\t\t\tconst mx = m - 0.35;\n\t\t\treturn 1.74435060 + mx * (0.63486428 + mx * (0.53984256 + mx * (0.57189271 + mx * (0.67029514 + mx * 0.83258659))));\n\t\t}\n\t\tif (m <= 0.5) {\n\t\t\tconst mx = m - 0.45;\n\t\t\treturn 1.81388394 + mx * (0.76316325 + mx * (0.76192861 + mx * (0.95107465 + mx * (1.31518067 + mx * 1.92856069))));\n\t\t}\n\t\tif (m <= 0.6) {\n\t\t\tconst mx = m - 0.55;\n\t\t\treturn 1.89892491 + mx * (0.95052179 + mx * (1.15107759 + mx * (1.75023911 + mx * (2.95267681 + mx * 5.28580040))));\n\t\t}\n\t\tif (m <= 0.7) {\n\t\t\tconst mx = m - 0.65;\n\t\t\treturn 2.00759840 + mx * (1.24845723 + mx * (1.92623466 + mx * (3.75128964 + mx * (8.11994455 + mx * (18.6657213 + mx * 44.6039248)))));\n\t\t}\n\t\tif (m <= 0.8) {\n\t\t\tconst mx = m - 0.75;\n\t\t\treturn 2.15651565 + mx * (1.79180564 + mx * (3.82675129 + mx * (10.3867247 + mx * (31.4033141 + mx * (100.923704 + mx * (337.326828 + mx * 1158.70793))))));\n\t\t}\n\t\tif (m <= 0.85) {\n\t\t\tconst mx = m - 0.825;\n\t\t\treturn 2.31812262 + mx * (2.61692015 + mx * (7.89793508 + mx * (30.5023972 + mx * (131.486937 + mx * (602.984764 + mx * 2877.02462)))));\n\t\t}\n\t\tconst mx = m - 0.875;\n\t\treturn 2.47359617 + mx * (3.72762424 + mx * (15.6073930 + mx * (84.1285084 + mx * (506.981820 + mx * (3252.27706 + mx * (21713.2424 + mx * 149037.045))))));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "ellipticKFukushima",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Primitive */
    const m = sl.toFloat(_m);
    const D1 = 1.0 / 16.0, D2 = 1.0 / 32.0, D3 = 21.0 / 1024.0;
    const D4 = 31.0 / 2048.0, D5 = 6257.0 / 524288.0, D6 = 10293.0 / 1048576.0;
    const PIINV = 0.318309886;
    const mc = 1.0 - m;
    if (mc < 1.05e-8) {
      return 1.38629436 - 0.5 * Math.log(mc);
    }
    if (mc < 0.1) {
      const nome = mc *
        (D1 + mc * (D2 + mc * (D3 + mc * (D4 + mc * (D5 + mc * D6)))));
      const mx = mc - 0.05;
      const kkc = 1.59100345 +
        mx *
          (0.41600074 +
            mx * (0.24579151 + mx * (0.17948148 + mx * 0.14455606)));
      return -kkc * PIINV * Math.log(nome);
    }
    if (m <= 0.1) {
      const mx = m - 0.05;
      return 1.59100345 +
        mx *
          (0.41600074 +
            mx * (0.24579151 + mx * (0.17948148 + mx * 0.14455606)));
    }
    if (m <= 0.2) {
      const mx = m - 0.15;
      return 1.63525673 +
        mx *
          (0.47119063 +
            mx * (0.30972841 + mx * (0.25220831 + mx * 0.22672562)));
    }
    if (m <= 0.3) {
      const mx = m - 0.25;
      return 1.68575035 +
        mx *
          (0.54173185 +
            mx * (0.40152444 + mx * (0.36964247 + mx * 0.37606072)));
    }
    if (m <= 0.4) {
      const mx = m - 0.35;
      return 1.74435060 +
        mx *
          (0.63486428 +
            mx *
              (0.53984256 +
                mx * (0.57189271 + mx * (0.67029514 + mx * 0.83258659))));
    }
    if (m <= 0.5) {
      const mx = m - 0.45;
      return 1.81388394 +
        mx *
          (0.76316325 +
            mx *
              (0.76192861 +
                mx * (0.95107465 + mx * (1.31518067 + mx * 1.92856069))));
    }
    if (m <= 0.6) {
      const mx = m - 0.55;
      return 1.89892491 +
        mx *
          (0.95052179 +
            mx *
              (1.15107759 +
                mx * (1.75023911 + mx * (2.95267681 + mx * 5.28580040))));
    }
    if (m <= 0.7) {
      const mx = m - 0.65;
      return 2.00759840 +
        mx *
          (1.24845723 +
            mx *
              (1.92623466 +
                mx *
                  (3.75128964 +
                    mx * (8.11994455 + mx * (18.6657213 + mx * 44.6039248)))));
    }
    if (m <= 0.8) {
      const mx = m - 0.75;
      return 2.15651565 +
        mx *
          (1.79180564 +
            mx *
              (3.82675129 +
                mx *
                  (10.3867247 +
                    mx *
                      (31.4033141 +
                        mx *
                          (100.923704 +
                            mx * (337.326828 + mx * 1158.70793))))));
    }
    if (m <= 0.85) {
      const mx = m - 0.825;
      return 2.31812262 +
        mx *
          (2.61692015 +
            mx *
              (7.89793508 +
                mx *
                  (30.5023972 +
                    mx * (131.486937 + mx * (602.984764 + mx * 2877.02462)))));
    }
    const mx = m - 0.875;
    return 2.47359617 +
      mx *
        (3.72762424 +
          mx *
            (15.6073930 +
              mx *
                (84.1285084 +
                  mx *
                    (506.981820 +
                      mx *
                        (3252.27706 + mx * (21713.2424 + mx * 149037.045))))));
  }, ["m"]),
  "{ :m |\n\t\t/* https://observablehq.com/@dan-reznik/jacobi-elliptic-functions */\n\t\t<primitive:\n\t\tconst m = sl.toFloat(_m);\n\t\tconst D1 = 1.0 / 16.0, D2 = 1.0 / 32.0, D3 = 21.0 / 1024.0;\n\t\tconst D4 = 31.0 / 2048.0, D5 = 6257.0 / 524288.0, D6 = 10293.0 / 1048576.0;\n\t\tconst PIINV = 0.318309886;\n\t\tconst mc = 1.0 - m;\n\t\tif (mc < 1.05e-8) {\n\t\t\treturn 1.38629436 - 0.5 * Math.log(mc);\n\t\t}\n\t\tif (mc < 0.1) {\n\t\t\tconst nome = mc * (D1 + mc * (D2 + mc * (D3 + mc * (D4 + mc * (D5 + mc * D6)))))\n\t\t\tconst mx = mc - 0.05;\n\t\t\tconst kkc = 1.59100345 + mx * (0.41600074 + mx * (0.24579151 + mx * (0.17948148 + mx * 0.14455606)));\n\t\t\treturn -kkc * PIINV * Math.log(nome);\n\t\t}\n\t\tif (m <= 0.1) {\n\t\t\tconst mx = m - 0.05;\n\t\t\treturn 1.59100345 + mx * (0.41600074 + mx * (0.24579151 + mx * (0.17948148 + mx * 0.14455606)));\n\t\t}\n\t\tif (m <= 0.2) {\n\t\t\tconst mx = m - 0.15;\n\t\t\treturn 1.63525673 + mx * (0.47119063 + mx * (0.30972841 + mx * (0.25220831 + mx * 0.22672562)));\n\t\t}\n\t\tif (m <= 0.3) {\n\t\t\tconst mx = m - 0.25;\n\t\t\treturn 1.68575035 + mx * (0.54173185 + mx * (0.40152444 + mx * (0.36964247 + mx * 0.37606072)));\n\t\t}\n\t\tif (m <= 0.4) {\n\t\t\tconst mx = m - 0.35;\n\t\t\treturn 1.74435060 + mx * (0.63486428 + mx * (0.53984256 + mx * (0.57189271 + mx * (0.67029514 + mx * 0.83258659))));\n\t\t}\n\t\tif (m <= 0.5) {\n\t\t\tconst mx = m - 0.45;\n\t\t\treturn 1.81388394 + mx * (0.76316325 + mx * (0.76192861 + mx * (0.95107465 + mx * (1.31518067 + mx * 1.92856069))));\n\t\t}\n\t\tif (m <= 0.6) {\n\t\t\tconst mx = m - 0.55;\n\t\t\treturn 1.89892491 + mx * (0.95052179 + mx * (1.15107759 + mx * (1.75023911 + mx * (2.95267681 + mx * 5.28580040))));\n\t\t}\n\t\tif (m <= 0.7) {\n\t\t\tconst mx = m - 0.65;\n\t\t\treturn 2.00759840 + mx * (1.24845723 + mx * (1.92623466 + mx * (3.75128964 + mx * (8.11994455 + mx * (18.6657213 + mx * 44.6039248)))));\n\t\t}\n\t\tif (m <= 0.8) {\n\t\t\tconst mx = m - 0.75;\n\t\t\treturn 2.15651565 + mx * (1.79180564 + mx * (3.82675129 + mx * (10.3867247 + mx * (31.4033141 + mx * (100.923704 + mx * (337.326828 + mx * 1158.70793))))));\n\t\t}\n\t\tif (m <= 0.85) {\n\t\t\tconst mx = m - 0.825;\n\t\t\treturn 2.31812262 + mx * (2.61692015 + mx * (7.89793508 + mx * (30.5023972 + mx * (131.486937 + mx * (602.984764 + mx * 2877.02462)))));\n\t\t}\n\t\tconst mx = m - 0.875;\n\t\treturn 2.47359617 + mx * (3.72762424 + mx * (15.6073930 + mx * (84.1285084 + mx * (506.981820 + mx * (3252.27706 + mx * (21713.2424 + mx * 149037.045))))));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "erf",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_x, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = 0.3275911;
        let _t = _solidus_2(1.0, _plusSign_2(1.0, _asterisk_2(_p, _x)));
        let _a1 = _asterisk_2(0.254829592, _t);
        let _a2 = _asterisk_2(_asterisk_2(-0.284496736, _t), _t);
        let _a3 = _asterisk_2(
          _asterisk_2(_asterisk_2(1.421413741, _t), _t),
          _t,
        );
        let _a4 = _asterisk_2(
          _asterisk_2(_asterisk_2(_asterisk_2(-1.453152027, _t), _t), _t),
          _t,
        );
        let _a5 = _asterisk_2(
          _asterisk_2(
            _asterisk_2(_asterisk_2(_asterisk_2(1.061405429, _t), _t), _t),
            _t,
          ),
          _t,
        );
        return _hyphenMinus_2(
          1.0,
          _asterisk_2(
            _plusSign_2(
              _plusSign_2(_plusSign_2(_plusSign_2(_a1, _a2), _a3), _a4),
              _a5,
            ),
            _exp_1(_negate_1(_square_1(_x))),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_erf_1(_negate_1(_x)));
      }, []),
    );
  }, ["x"]),
  "{ :x |\n\t\t(x >= 0.0).if {\n\t\t\tlet p = 0.3275911;\n\t\t\tlet t = 1.0 / (1.0 + (p * x));\n\t\t\tlet a1 = 0.254829592 * t;\n\t\t\tlet a2 = -0.284496736 * t * t;\n\t\t\tlet a3 = 1.421413741 * t * t * t;\n\t\t\tlet a4 = -1.453152027 * t * t * t * t;\n\t\t\tlet a5 = 1.061405429 * t * t * t * t * t;\n\t\t\t1.0 - ((a1 + a2 + a3 + a4 + a5) * x.square.negate.exp)\n\t\t} {\n\t\t\tx.negate.erf.negate\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "erf",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_x, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = 0.3275911;
        let _t = _solidus_2(1.0, _plusSign_2(1.0, _asterisk_2(_p, _x)));
        let _a1 = _asterisk_2(0.254829592, _t);
        let _a2 = _asterisk_2(_asterisk_2(-0.284496736, _t), _t);
        let _a3 = _asterisk_2(
          _asterisk_2(_asterisk_2(1.421413741, _t), _t),
          _t,
        );
        let _a4 = _asterisk_2(
          _asterisk_2(_asterisk_2(_asterisk_2(-1.453152027, _t), _t), _t),
          _t,
        );
        let _a5 = _asterisk_2(
          _asterisk_2(
            _asterisk_2(_asterisk_2(_asterisk_2(1.061405429, _t), _t), _t),
            _t,
          ),
          _t,
        );
        return _hyphenMinus_2(
          1.0,
          _asterisk_2(
            _plusSign_2(
              _plusSign_2(_plusSign_2(_plusSign_2(_a1, _a2), _a3), _a4),
              _a5,
            ),
            _exp_1(_negate_1(_square_1(_x))),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_erf_1(_negate_1(_x)));
      }, []),
    );
  }, ["x"]),
  "{ :x |\n\t\t(x >= 0.0).if {\n\t\t\tlet p = 0.3275911;\n\t\t\tlet t = 1.0 / (1.0 + (p * x));\n\t\t\tlet a1 = 0.254829592 * t;\n\t\t\tlet a2 = -0.284496736 * t * t;\n\t\t\tlet a3 = 1.421413741 * t * t * t;\n\t\t\tlet a4 = -1.453152027 * t * t * t * t;\n\t\t\tlet a5 = 1.061405429 * t * t * t * t * t;\n\t\t\t1.0 - ((a1 + a2 + a3 + a4 + a5) * x.square.negate.exp)\n\t\t} {\n\t\t\tx.negate.erf.negate\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "erfAbramowitzStegun",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_x, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = 0.47047;
        let _t = _solidus_2(1.0, _plusSign_2(1.0, _asterisk_2(_p, _x)));
        let _a1 = _asterisk_2(0.3480242, _t);
        let _a2 = _asterisk_2(_asterisk_2(-0.0958798, _t), _t);
        let _a3 = _asterisk_2(_asterisk_2(_asterisk_2(0.7478556, _t), _t), _t);
        return _hyphenMinus_2(
          1n,
          _asterisk_2(
            _plusSign_2(_plusSign_2(_a1, _a2), _a3),
            _exp_1(_negate_1(_square_1(_x))),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_erf_1(_negate_1(_x)));
      }, []),
    );
  }, ["x"]),
  "{ :x |\n\t\t(x >= 0.0).if {\n\t\t\tlet p = 0.47047;\n\t\t\tlet t = 1.0 / (1.0 + (p * x));\n\t\t\tlet a1 = 0.3480242 * t;\n\t\t\tlet a2 = -0.0958798 * t * t;\n\t\t\tlet a3 = 0.7478556 * t * t * t;\n\t\t\t1 - ((a1 + a2 + a3) * x.square.negate.exp)\n\t\t} {\n\t\t\tx.negate.erf.negate\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "erfAbramowitzStegun",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_x, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = 0.47047;
        let _t = _solidus_2(1.0, _plusSign_2(1.0, _asterisk_2(_p, _x)));
        let _a1 = _asterisk_2(0.3480242, _t);
        let _a2 = _asterisk_2(_asterisk_2(-0.0958798, _t), _t);
        let _a3 = _asterisk_2(_asterisk_2(_asterisk_2(0.7478556, _t), _t), _t);
        return _hyphenMinus_2(
          1n,
          _asterisk_2(
            _plusSign_2(_plusSign_2(_a1, _a2), _a3),
            _exp_1(_negate_1(_square_1(_x))),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_erf_1(_negate_1(_x)));
      }, []),
    );
  }, ["x"]),
  "{ :x |\n\t\t(x >= 0.0).if {\n\t\t\tlet p = 0.47047;\n\t\t\tlet t = 1.0 / (1.0 + (p * x));\n\t\t\tlet a1 = 0.3480242 * t;\n\t\t\tlet a2 = -0.0958798 * t * t;\n\t\t\tlet a3 = 0.7478556 * t * t * t;\n\t\t\t1 - ((a1 + a2 + a3) * x.square.negate.exp)\n\t\t} {\n\t\t\tx.negate.erf.negate\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "erfc",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _hyphenMinus_2(1.0, _erf_1(_x));
  }, ["x"]),
  "{ :x |\n\t\t1.0 - x.erf\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "erfc",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _hyphenMinus_2(1.0, _erf_1(_x));
  }, ["x"]),
  "{ :x |\n\t\t1.0 - x.erf\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "fresnel",
  ["x", "k", "n"],
  sl.annotateFunction(function (_x, _k, _n) {
    /* Statements */
    _x = _Float_1(_x);
    _k = _String_1(_k);
    _n = _Float_1(_n);
    return _uncheckedFresnel_3(_x, _k, _n);
  }, ["x", "k", "n"]),
  "{ :x Float :k String :n Float |\n\t\tuncheckedFresnel(x, k, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "fresnel",
  ["x", "k", "n"],
  sl.annotateFunction(function (_x, _k, _n) {
    /* Statements */
    _x = _Float_1(_x);
    _k = _String_1(_k);
    _n = _Float_1(_n);
    return _uncheckedFresnel_3(_x, _k, _n);
  }, ["x", "k", "n"]),
  "{ :x Float :k String :n Float |\n\t\tuncheckedFresnel(x, k, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "uncheckedFresnel",
  ["x", "k", "n"],
  sl.annotateFunction(function (_x, _k, _n) {
    /* Primitive */
    const x = _x;
    const n = _n;
    const f = (_k === "C") ? Math.cos : Math.sin;
    const pi = Math.PI;
    const dx = x / n;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const t = i * dx;
      const u = (i + 1) * dx;
      sum += (f(pi * (t ** 2) / 2) + f(pi * (u ** 2) / 2)) / 2 * dx;
    }
    return sum;
  }, ["x", "k", "n"]),
  "{ :x :k :n |\n\t\t<primitive:\n\t\tconst x = _x;\n\t\tconst n = _n;\n\t\tconst f = (_k === 'C') ? Math.cos : Math.sin;\n\t\tconst pi = Math.PI;\n\t\tconst dx = x / n;\n\t\tlet sum = 0;\n\t\tfor (let i = 0; i < n; i++) {\n\t\t\tconst t = i * dx;\n\t\t\tconst u = (i + 1) * dx;\n\t\t\tsum += (f(pi * (t ** 2) / 2) + f(pi * (u ** 2) / 2)) / 2 * dx;\n\t\t}\n\t\treturn sum;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "uncheckedFresnel",
  ["x", "k", "n"],
  sl.annotateFunction(function (_x, _k, _n) {
    /* Primitive */
    const x = _x;
    const n = _n;
    const f = (_k === "C") ? Math.cos : Math.sin;
    const pi = Math.PI;
    const dx = x / n;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const t = i * dx;
      const u = (i + 1) * dx;
      sum += (f(pi * (t ** 2) / 2) + f(pi * (u ** 2) / 2)) / 2 * dx;
    }
    return sum;
  }, ["x", "k", "n"]),
  "{ :x :k :n |\n\t\t<primitive:\n\t\tconst x = _x;\n\t\tconst n = _n;\n\t\tconst f = (_k === 'C') ? Math.cos : Math.sin;\n\t\tconst pi = Math.PI;\n\t\tconst dx = x / n;\n\t\tlet sum = 0;\n\t\tfor (let i = 0; i < n; i++) {\n\t\t\tconst t = i * dx;\n\t\t\tconst u = (i + 1) * dx;\n\t\t\tsum += (f(pi * (t ** 2) / 2) + f(pi * (u ** 2) / 2)) / 2 * dx;\n\t\t}\n\t\treturn sum;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "fresnelC",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _fresnel_3(_z, "C", 2000n);
  }, ["z"]),
  "{ :z |\n\t\tfresnel(z, 'C', 2000L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "fresnelC",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _fresnel_3(_z, "C", 2000n);
  }, ["z"]),
  "{ :z |\n\t\tfresnel(z, 'C', 2000L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "fresnelS",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _fresnel_3(_z, "S", 2000n);
  }, ["z"]),
  "{ :z |\n\t\tfresnel(z, 'S', 2000L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "fresnelS",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _fresnel_3(_z, "S", 2000n);
  }, ["z"]),
  "{ :z |\n\t\tfresnel(z, 'S', 2000L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "jacobianEllipticFunctions",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Primitive */
    const u = _u;
    const m = _m;
    const mc = 1.0 - m,
      uA = 1.76269 + mc * 1.16357,
      uT = 9.207e-4 - m * 4.604e-4;
    let u0 = u;
    let broke = false;
    let n;
    for (n = 0; n <= 20; n++) {
      if (u0 < uT) {
        broke = true;
        break;
      }
      u0 = u0 * 0.5;
    }
    if (!broke) {
      console.log("jacobianEllipticFunctions: too large input argument: u=", u);
    }
    const v = u0 * u0;
    let a = 1.0, b = v * 0.5, y, z, my, goto2 = false, j;
    if (u < uA) {
      for (j = 1; j <= n; j++) {
        y = b * (a * 2.0 - b);
        z = a * a;
        my = m * y;
        b = (y * 2.0) * (z - my);
        a = z * z - my * y;
      }
    } else {
      for (j = 1; j <= n; j++) {
        y = b * (a * 2.0 - b);
        z = a * a;
        my = m * y;
        if (z < my * 2.0) {
          goto2 = true;
          break;
        }
        b = (y * 2.0) * (z - my);
        a = z * z - my * y;
      }
    }
    if (!goto2) {
      b = b / a;
      y = b * (2.0 - b);
      return {
        u: u,
        m: m,
        sn: Math.sqrt(y),
        cn: 1.0 - b,
        dn: Math.sqrt(1.0 - m * y),
      };
    }
    let c = a - b, mc2 = mc * 2.0, m2 = m * 2.0;
    for (let i = j; i <= n; i++) {
      let x = c * c;
      z = a * a;
      let w = m * x * x - mc * z * z;
      let xz = x * z;
      c = mc2 * xz + w;
      a = m2 * xz - w;
    }
    c = c / a;
    let x = c * c;
    return {
      u: u,
      m: m,
      sn: Math.sqrt(1.0 - x),
      cn: c,
      dn: Math.sqrt(mc + m * x),
    };
  }, ["u", "m"]),
  '{ :u :m |\n\t\t/* https://observablehq.com/@dan-reznik/jacobi-elliptic-functions */\n\t\t<primitive:\n\t\tconst u = _u;\n\t\tconst m = _m;\n\t\tconst mc = 1.0 - m, uA = 1.76269 + mc * 1.16357, uT = 9.207e-4 - m * 4.604e-4;\n\t\tlet u0 = u;\n\t\tlet broke = false;\n\t\tlet n;\n\t\tfor (n = 0; n <= 20; n++) {\n\t\t\tif (u0 < uT) {\n\t\t\t\tbroke = true;\n\t\t\t\tbreak;\n\t\t\t}\n\t\t\tu0 = u0 * 0.5;\n\t\t}\n\t\tif (!broke) {\n\t\t\tconsole.log("jacobianEllipticFunctions: too large input argument: u=", u)\n\t\t};\n\t\tconst v = u0 * u0;\n\t\tlet a = 1.0, b = v * 0.5, y, z, my, goto2 = false, j;\n\t\tif (u < uA) {\n\t\t\tfor (j = 1; j <= n; j++) {\n\t\t\t\ty = b * (a * 2.0 - b);\n\t\t\t\tz = a * a;\n\t\t\t\tmy = m * y;\n\t\t\t\tb = (y * 2.0) * (z - my);\n\t\t\t\ta = z * z - my * y;\n\t\t\t}\n\t\t} else {\n\t\t\tfor (j = 1; j <= n; j++) {\n\t\t\t\ty = b * (a * 2.0 - b);\n\t\t\t\tz = a * a;\n\t\t\t\tmy = m * y;\n\t\t\t\tif (z < my * 2.0) {\n\t\t\t\t\tgoto2 = true;\n\t\t\t\t\tbreak;\n\t\t\t\t}\n\t\t\t\tb = (y * 2.0) * (z - my);\n\t\t\t\ta = z * z - my * y\n\t\t\t}\n\t\t}\n\t\tif (!goto2) {\n\t\t\tb = b / a; y = b * (2.0 - b);\n\t\t\treturn { u: u, m: m, sn: Math.sqrt(y), cn: 1.0 - b, dn: Math.sqrt(1.0 - m * y) };\n\t\t}\n\t\tlet c = a - b, mc2 = mc * 2.0, m2 = m * 2.0;\n\t\tfor (let i = j; i <= n; i++) {\n\t\t\tlet x = c * c;\n\t\t\tz = a * a;\n\t\t\tlet w = m * x * x - mc * z * z;\n\t\t\tlet xz = x * z;\n\t\t\tc = mc2 * xz + w;\n\t\t\ta = m2 * xz - w;\n\t\t}\n\t\tc = c / a;\n\t\tlet x = c * c;\n\t\treturn { u: u, m: m, sn: Math.sqrt(1.0 - x), cn: c, dn: Math.sqrt(mc + m * x) };\n\t\t>\n\t}',
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "jacobianEllipticFunctions",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Primitive */
    const u = _u;
    const m = _m;
    const mc = 1.0 - m,
      uA = 1.76269 + mc * 1.16357,
      uT = 9.207e-4 - m * 4.604e-4;
    let u0 = u;
    let broke = false;
    let n;
    for (n = 0; n <= 20; n++) {
      if (u0 < uT) {
        broke = true;
        break;
      }
      u0 = u0 * 0.5;
    }
    if (!broke) {
      console.log("jacobianEllipticFunctions: too large input argument: u=", u);
    }
    const v = u0 * u0;
    let a = 1.0, b = v * 0.5, y, z, my, goto2 = false, j;
    if (u < uA) {
      for (j = 1; j <= n; j++) {
        y = b * (a * 2.0 - b);
        z = a * a;
        my = m * y;
        b = (y * 2.0) * (z - my);
        a = z * z - my * y;
      }
    } else {
      for (j = 1; j <= n; j++) {
        y = b * (a * 2.0 - b);
        z = a * a;
        my = m * y;
        if (z < my * 2.0) {
          goto2 = true;
          break;
        }
        b = (y * 2.0) * (z - my);
        a = z * z - my * y;
      }
    }
    if (!goto2) {
      b = b / a;
      y = b * (2.0 - b);
      return {
        u: u,
        m: m,
        sn: Math.sqrt(y),
        cn: 1.0 - b,
        dn: Math.sqrt(1.0 - m * y),
      };
    }
    let c = a - b, mc2 = mc * 2.0, m2 = m * 2.0;
    for (let i = j; i <= n; i++) {
      let x = c * c;
      z = a * a;
      let w = m * x * x - mc * z * z;
      let xz = x * z;
      c = mc2 * xz + w;
      a = m2 * xz - w;
    }
    c = c / a;
    let x = c * c;
    return {
      u: u,
      m: m,
      sn: Math.sqrt(1.0 - x),
      cn: c,
      dn: Math.sqrt(mc + m * x),
    };
  }, ["u", "m"]),
  '{ :u :m |\n\t\t/* https://observablehq.com/@dan-reznik/jacobi-elliptic-functions */\n\t\t<primitive:\n\t\tconst u = _u;\n\t\tconst m = _m;\n\t\tconst mc = 1.0 - m, uA = 1.76269 + mc * 1.16357, uT = 9.207e-4 - m * 4.604e-4;\n\t\tlet u0 = u;\n\t\tlet broke = false;\n\t\tlet n;\n\t\tfor (n = 0; n <= 20; n++) {\n\t\t\tif (u0 < uT) {\n\t\t\t\tbroke = true;\n\t\t\t\tbreak;\n\t\t\t}\n\t\t\tu0 = u0 * 0.5;\n\t\t}\n\t\tif (!broke) {\n\t\t\tconsole.log("jacobianEllipticFunctions: too large input argument: u=", u)\n\t\t};\n\t\tconst v = u0 * u0;\n\t\tlet a = 1.0, b = v * 0.5, y, z, my, goto2 = false, j;\n\t\tif (u < uA) {\n\t\t\tfor (j = 1; j <= n; j++) {\n\t\t\t\ty = b * (a * 2.0 - b);\n\t\t\t\tz = a * a;\n\t\t\t\tmy = m * y;\n\t\t\t\tb = (y * 2.0) * (z - my);\n\t\t\t\ta = z * z - my * y;\n\t\t\t}\n\t\t} else {\n\t\t\tfor (j = 1; j <= n; j++) {\n\t\t\t\ty = b * (a * 2.0 - b);\n\t\t\t\tz = a * a;\n\t\t\t\tmy = m * y;\n\t\t\t\tif (z < my * 2.0) {\n\t\t\t\t\tgoto2 = true;\n\t\t\t\t\tbreak;\n\t\t\t\t}\n\t\t\t\tb = (y * 2.0) * (z - my);\n\t\t\t\ta = z * z - my * y\n\t\t\t}\n\t\t}\n\t\tif (!goto2) {\n\t\t\tb = b / a; y = b * (2.0 - b);\n\t\t\treturn { u: u, m: m, sn: Math.sqrt(y), cn: 1.0 - b, dn: Math.sqrt(1.0 - m * y) };\n\t\t}\n\t\tlet c = a - b, mc2 = mc * 2.0, m2 = m * 2.0;\n\t\tfor (let i = j; i <= n; i++) {\n\t\t\tlet x = c * c;\n\t\t\tz = a * a;\n\t\t\tlet w = m * x * x - mc * z * z;\n\t\t\tlet xz = x * z;\n\t\t\tc = mc2 * xz + w;\n\t\t\ta = m2 * xz - w;\n\t\t}\n\t\tc = c / a;\n\t\tlet x = c * c;\n\t\treturn { u: u, m: m, sn: Math.sqrt(1.0 - x), cn: c, dn: Math.sqrt(mc + m * x) };\n\t\t>\n\t}',
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "lambertW",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _z = _hyphenMinus_1(_exp_1(-1.0));
    return _if_3(
      _lessThanSign_2(_x, _z),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_x, "lambertW: undefined");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _max_2(4.0, _ceilingFloat_1(_solidus_2(_log10_1(_x), 3.0)));
        let _w = _solidus_2(
          _asterisk_2(3.0, _log_1(_plusSign_2(_x, 1.0))),
          4.0,
        );
        _timesRepeat_2(
          _k,
          sl.annotateFunction(function () {
            /* Statements */
            let _e = _exp_1(_w);
            return _w = _hyphenMinus_2(
              _w,
              _solidus_2(
                _hyphenMinus_2(_asterisk_2(_w, _e), _x),
                _hyphenMinus_2(
                  _asterisk_2(_e, _plusSign_2(_w, 1.0)),
                  _solidus_2(
                    _asterisk_2(
                      _plusSign_2(_w, 2.0),
                      _hyphenMinus_2(_asterisk_2(_w, _e), _x),
                    ),
                    _plusSign_2(_asterisk_2(2.0, _w), 2.0),
                  ),
                ),
              ),
            );
          }, []),
        );
        return _w;
      }, []),
    );
  }, ["x"]),
  "{ :x |\n\t\tlet z = -1.0.exp.-;\n\t\t(x < z).if {\n\t\t\tx.error('lambertW: undefined')\n\t\t} {\n\t\t\tlet k = max(4.0, ceilingFloat(log10(x) / 3.0));\n\t\t\tlet w = 3.0 * log(x + 1.0) / 4.0;\n\t\t\tk.timesRepeat {\n\t\t\t\tlet e = exp(w);\n\t\t\t\tw := w - (\n\t\t\t\t\t((w * e) - x)\n\t\t\t\t\t/ (\n\t\t\t\t\t\t(e * (w + 1.0))\n\t\t\t\t\t\t- (\n\t\t\t\t\t\t\t((w + 2.0) * ((w * e) - x))\n\t\t\t\t\t\t\t/ ((2.0 * w) + 2.0)\n\t\t\t\t\t\t)\n\t\t\t\t\t)\n\t\t\t\t)\n\t\t\t};\n\t\t\tw\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "lambertW",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _z = _hyphenMinus_1(_exp_1(-1.0));
    return _if_3(
      _lessThanSign_2(_x, _z),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_x, "lambertW: undefined");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _max_2(4.0, _ceilingFloat_1(_solidus_2(_log10_1(_x), 3.0)));
        let _w = _solidus_2(
          _asterisk_2(3.0, _log_1(_plusSign_2(_x, 1.0))),
          4.0,
        );
        _timesRepeat_2(
          _k,
          sl.annotateFunction(function () {
            /* Statements */
            let _e = _exp_1(_w);
            return _w = _hyphenMinus_2(
              _w,
              _solidus_2(
                _hyphenMinus_2(_asterisk_2(_w, _e), _x),
                _hyphenMinus_2(
                  _asterisk_2(_e, _plusSign_2(_w, 1.0)),
                  _solidus_2(
                    _asterisk_2(
                      _plusSign_2(_w, 2.0),
                      _hyphenMinus_2(_asterisk_2(_w, _e), _x),
                    ),
                    _plusSign_2(_asterisk_2(2.0, _w), 2.0),
                  ),
                ),
              ),
            );
          }, []),
        );
        return _w;
      }, []),
    );
  }, ["x"]),
  "{ :x |\n\t\tlet z = -1.0.exp.-;\n\t\t(x < z).if {\n\t\t\tx.error('lambertW: undefined')\n\t\t} {\n\t\t\tlet k = max(4.0, ceilingFloat(log10(x) / 3.0));\n\t\t\tlet w = 3.0 * log(x + 1.0) / 4.0;\n\t\t\tk.timesRepeat {\n\t\t\t\tlet e = exp(w);\n\t\t\t\tw := w - (\n\t\t\t\t\t((w * e) - x)\n\t\t\t\t\t/ (\n\t\t\t\t\t\t(e * (w + 1.0))\n\t\t\t\t\t\t- (\n\t\t\t\t\t\t\t((w + 2.0) * ((w * e) - x))\n\t\t\t\t\t\t\t/ ((2.0 * w) + 2.0)\n\t\t\t\t\t\t)\n\t\t\t\t\t)\n\t\t\t\t)\n\t\t\t};\n\t\t\tw\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "productLog",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Float_1(_self);
    return _uncheckedProductLog_1(_self);
  }, ["self"]),
  "{ :self Float |\n\t\tuncheckedProductLog(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "productLog",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Float_1(_self);
    return _uncheckedProductLog_1(_self);
  }, ["self"]),
  "{ :self Float |\n\t\tuncheckedProductLog(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "uncheckedProductLog",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    function log1Exp(x) {
      return x <= 0 ? Math.log1p(Math.exp(x)) : x + log1Exp(-x);
    }
    function lambertW0Log_xmodar(logX) {
      if (Number.isNaN(logX)) {
        return NaN;
      }
      const logXE = +logX + 1;
      const logY = 0.5 * log1Exp(logXE);
      const logZ = Math.log(log1Exp(logY));
      const logN = log1Exp(/* log(b)= */ 0.13938040121300527 + logY);
      const logD = log1Exp(/* log(c)= */ -0.7875514895451805 + logZ);
      let w = -1 + /* a= */ 2.036 * (logN - logD);
      w *= (logXE - Math.log(w)) / (1 + w);
      w *= (logXE - Math.log(w)) / (1 + w);
      w *= (logXE - Math.log(w)) / (1 + w);
      return Number.isNaN(w) ? (logXE < 0 ? 0 : Infinity) : w;
    }
    function lambertW0_IaconoBoyd(x) {
      if (x >= 0) {
        return lambertW0Log_xmodar(Math.log(x));
      }
      const xE = x * Math.E;
      if (Number.isNaN(x) || xE < -1) {
        console.log("x", x, xE);
        return NaN;
      }
      const y = (1 + xE) ** 0.5;
      const z = Math.log(y + 1);
      const n = 1 + /* b= */ 1.1495613113577325 * y;
      const d = 1 + /* c= */ 0.4549574005654461 * z;
      let w = -1 + /* a= */ 2.036 * Math.log(n / d);
      w *= Math.log(xE / w) / (1 + w);
      w *= Math.log(xE / w) / (1 + w);
      w *= Math.log(xE / w) / (1 + w);
      return Number.isNaN(w) ? (xE < -0.5 ? -1 : x) : w;
    }
    return lambertW0_IaconoBoyd(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\t/* https://github.com/howion/lambert-w-function */\n\t\tfunction log1Exp(x) {\n\t\t\treturn x <= 0 ? Math.log1p(Math.exp(x)) : x + log1Exp(-x)\n\t\t}\n\t\tfunction lambertW0Log_xmodar(logX) {\n\t\t\tif (Number.isNaN(logX)) {\n\t\t\t\treturn NaN;\n\t\t\t};\n\t\t\tconst logXE = +logX + 1;\n\t\t\tconst logY = 0.5 * log1Exp(logXE);\n\t\t\tconst logZ = Math.log(log1Exp(logY));\n\t\t\tconst logN = log1Exp(/* log(b)= */ 0.13938040121300527 + logY);\n\t\t\tconst logD = log1Exp(/* log(c)= */ -0.7875514895451805 + logZ);\n\t\t\tlet w = -1 + /* a= */ 2.036 * (logN - logD);\n\t\t\tw *= (logXE - Math.log(w)) / (1 + w);\n\t\t\tw *= (logXE - Math.log(w)) / (1 + w);\n\t\t\tw *= (logXE - Math.log(w)) / (1 + w);\n\t\t\treturn Number.isNaN(w) ? (logXE < 0 ? 0 : Infinity) : w\n\t\t}\n\t\tfunction lambertW0_IaconoBoyd(x) {\n\t\t\tif (x >= 0) {\n\t\t\t\treturn lambertW0Log_xmodar(Math.log(x));\n\t\t\t};\n\t\t\tconst xE = x * Math.E;\n\t\t\tif (Number.isNaN(x) || xE < -1) {\n\t\t\t\tconsole.log('x',x, xE);\n\t\t\t\treturn NaN;\n\t\t\t};\n\t\t\tconst y = (1 + xE) ** 0.5;\n\t\t\tconst z = Math.log(y + 1);\n\t\t\tconst n = 1 + /* b= */ 1.1495613113577325 * y;\n\t\t\tconst d = 1 + /* c= */ 0.4549574005654461 * z;\n\t\t\tlet w = -1 + /* a= */ 2.036 * Math.log(n / d);\n\t\t\tw *= Math.log(xE / w) / (1 + w);\n\t\t\tw *= Math.log(xE / w) / (1 + w);\n\t\t\tw *= Math.log(xE / w) / (1 + w);\n\t\t\treturn Number.isNaN(w) ? (xE < -0.5 ? -1 : x) : w\n\t\t}\n\t\treturn lambertW0_IaconoBoyd(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "uncheckedProductLog",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    function log1Exp(x) {
      return x <= 0 ? Math.log1p(Math.exp(x)) : x + log1Exp(-x);
    }
    function lambertW0Log_xmodar(logX) {
      if (Number.isNaN(logX)) {
        return NaN;
      }
      const logXE = +logX + 1;
      const logY = 0.5 * log1Exp(logXE);
      const logZ = Math.log(log1Exp(logY));
      const logN = log1Exp(/* log(b)= */ 0.13938040121300527 + logY);
      const logD = log1Exp(/* log(c)= */ -0.7875514895451805 + logZ);
      let w = -1 + /* a= */ 2.036 * (logN - logD);
      w *= (logXE - Math.log(w)) / (1 + w);
      w *= (logXE - Math.log(w)) / (1 + w);
      w *= (logXE - Math.log(w)) / (1 + w);
      return Number.isNaN(w) ? (logXE < 0 ? 0 : Infinity) : w;
    }
    function lambertW0_IaconoBoyd(x) {
      if (x >= 0) {
        return lambertW0Log_xmodar(Math.log(x));
      }
      const xE = x * Math.E;
      if (Number.isNaN(x) || xE < -1) {
        console.log("x", x, xE);
        return NaN;
      }
      const y = (1 + xE) ** 0.5;
      const z = Math.log(y + 1);
      const n = 1 + /* b= */ 1.1495613113577325 * y;
      const d = 1 + /* c= */ 0.4549574005654461 * z;
      let w = -1 + /* a= */ 2.036 * Math.log(n / d);
      w *= Math.log(xE / w) / (1 + w);
      w *= Math.log(xE / w) / (1 + w);
      w *= Math.log(xE / w) / (1 + w);
      return Number.isNaN(w) ? (xE < -0.5 ? -1 : x) : w;
    }
    return lambertW0_IaconoBoyd(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\t/* https://github.com/howion/lambert-w-function */\n\t\tfunction log1Exp(x) {\n\t\t\treturn x <= 0 ? Math.log1p(Math.exp(x)) : x + log1Exp(-x)\n\t\t}\n\t\tfunction lambertW0Log_xmodar(logX) {\n\t\t\tif (Number.isNaN(logX)) {\n\t\t\t\treturn NaN;\n\t\t\t};\n\t\t\tconst logXE = +logX + 1;\n\t\t\tconst logY = 0.5 * log1Exp(logXE);\n\t\t\tconst logZ = Math.log(log1Exp(logY));\n\t\t\tconst logN = log1Exp(/* log(b)= */ 0.13938040121300527 + logY);\n\t\t\tconst logD = log1Exp(/* log(c)= */ -0.7875514895451805 + logZ);\n\t\t\tlet w = -1 + /* a= */ 2.036 * (logN - logD);\n\t\t\tw *= (logXE - Math.log(w)) / (1 + w);\n\t\t\tw *= (logXE - Math.log(w)) / (1 + w);\n\t\t\tw *= (logXE - Math.log(w)) / (1 + w);\n\t\t\treturn Number.isNaN(w) ? (logXE < 0 ? 0 : Infinity) : w\n\t\t}\n\t\tfunction lambertW0_IaconoBoyd(x) {\n\t\t\tif (x >= 0) {\n\t\t\t\treturn lambertW0Log_xmodar(Math.log(x));\n\t\t\t};\n\t\t\tconst xE = x * Math.E;\n\t\t\tif (Number.isNaN(x) || xE < -1) {\n\t\t\t\tconsole.log('x',x, xE);\n\t\t\t\treturn NaN;\n\t\t\t};\n\t\t\tconst y = (1 + xE) ** 0.5;\n\t\t\tconst z = Math.log(y + 1);\n\t\t\tconst n = 1 + /* b= */ 1.1495613113577325 * y;\n\t\t\tconst d = 1 + /* c= */ 0.4549574005654461 * z;\n\t\t\tlet w = -1 + /* a= */ 2.036 * Math.log(n / d);\n\t\t\tw *= Math.log(xE / w) / (1 + w);\n\t\t\tw *= Math.log(xE / w) / (1 + w);\n\t\t\tw *= Math.log(xE / w) / (1 + w);\n\t\t\treturn Number.isNaN(w) ? (xE < -0.5 ? -1 : x) : w\n\t\t}\n\t\treturn lambertW0_IaconoBoyd(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "SpecialFunctions",
  "erf",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _erfMaclaurinSeries_3(_z, 128n, _times_2(1n, _power_2(10n, -12n)));
  }, ["z"]),
  "{ :z |\n\t\tz.erfMaclaurinSeries(128, 1E-12)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SpecialFunctions",
  "erfMaclaurinSeries",
  ["z", "i", "epsilon"],
  sl.annotateFunction(function (_z, _i, _epsilon) {
    /* Statements */
    let _y = _hyphenMinus_2(0n, _asterisk_2(_z, _z));
    let _c = _solidus_2(2n, _sqrt_1(_pi_1(1n)));
    return _asterisk_2(
      _c,
      _convergentSeries_6(
        sl.annotateFunction(function (_n) {
          /* Statements */
          let _m = _plusSign_2(_asterisk_2(2n, _n), 1n);
          return _asterisk_2(
            _solidus_2(_z, _m),
            _product_2(
              _Range_2(1n, _n),
              sl.annotateFunction(function (_k) {
                /* Statements */
                return _solidus_2(_y, _k);
              }, ["k"]),
            ),
          );
        }, ["n"]),
        0n,
        _i,
        1n,
        _epsilon,
        _plusSign_2,
      ),
    );
  }, ["z", "i", "epsilon"]),
  "{ :z :i :epsilon |\n\t\tlet y = 0 - (z * z);\n\t\tlet c = (2 / 1.pi.sqrt);\n\t\tc * { :n |\n\t\t\tlet m = (2 * n + 1);\n\t\t\t(z / m) * 1:n.product { :k |\n\t\t\t\ty / k\n\t\t\t}\n\t\t}.convergentSeries(0, i, 1, epsilon, +)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SpecialFunctions",
  "riemannXi",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _isZero_1(_z),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.5;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _isRealValuedNumber_1(_z),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_z, 0.0);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _riemannXi_1(_hyphenMinus_2(1.0, _z));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _asterisk_2(
                _asterisk_2(
                  _asterisk_2(_asterisk_2(0.5, _z), _hyphenMinus_2(_z, 1.0)),
                  _circumflexAccent_2(
                    _pi_1(1n),
                    _asterisk_2(_negate_1(_z), 0.5),
                  ),
                ),
                _zeta_1(_z),
              ),
              _gamma_1(_asterisk_2(0.5, _z)),
            );
          }, []),
        );
      }, []),
    );
  }, ["z"]),
  "{ :z |\n\t\tz.isZero.if {\n\t\t\t0.5\n\t\t} {\n\t\t\t(\n\t\t\t\tz.isRealValuedNumber & {\n\t\t\t\t\tz < 0.0\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\triemannXi(1.0 - z)\n\t\t\t} {\n\t\t\t\t/* ((z - 1.0) * gamma((0.5 * z) + 1.0) * zeta(z)) / sqrt(1.pi ^ z) */\n\t\t\t\t0.5 * z * (z - 1.0) * (1.pi ^ (-z * 0.5)) * zeta(z) * gamma(0.5 * z)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SpecialFunctions",
  "zeta",
  ["s"],
  sl.annotateFunction(function (_s) {
    /* Statements */
    let _p = 8.0;
    let _n = _roundFloat_1(
      _plusSign_2(
        _asterisk_2(1.3, _p),
        _asterisk_2(0.9, _abs_1(_imaginary_1(_s))),
      ),
    );
    let _e_1 = sl.annotateFunction(function (_k) {
      /* Statements */
      return _sum_2(
        _to_2(_k, _n),
        sl.annotateFunction(function (_j) {
          /* Statements */
          return _binomial_2(_n, _j);
        }, ["j"]),
      );
    }, ["k"]);
    sl.splArityCheck(_e_1, 1, "Initializer: _e_1");
    let _a = _solidus_2(
      1.0,
      _hyphenMinus_2(1.0, _circumflexAccent_2(2.0, _hyphenMinus_2(1.0, _s))),
    );
    let _b = _sum_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _solidus_2(
          _circumflexAccent_2(-1.0, _hyphenMinus_2(_k, 1.0)),
          _circumflexAccent_2(_k, _s),
        );
      }, ["k"]),
    );
    let _c = _solidus_2(1.0, _circumflexAccent_2(2.0, _n));
    let _d = _sum_2(
      _to_2(_plusSign_2(_n, 1n), _asterisk_2(2n, _n)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _solidus_2(
          _asterisk_2(
            _circumflexAccent_2(-1.0, _hyphenMinus_2(_k, 1.0)),
            _e_1(_hyphenMinus_2(_k, _n)),
          ),
          _circumflexAccent_2(_k, _s),
        );
      }, ["k"]),
    );
    return _asterisk_2(_a, _plusSign_2(_b, _asterisk_2(_c, _d)));
  }, ["s"]),
  "{ :s |\n\t\t/* http://numbers.computation.free.fr/Constants/Miscellaneous/zetaevaluations.pdf */\n\t\tlet p = 8.0;\n\t\tlet n = ((1.3 * p) + (0.9 * s.imaginary.abs)).roundFloat;\n\t\tlet e = { :k |\n\t\t\tk.to(n).sum { :j |\n\t\t\t\tbinomial(n, j)\n\t\t\t}\n\t\t};\n\t\tlet a = 1.0 / (1.0 - (2.0 ^ (1.0 - s)));\n\t\tlet b = 1.to(n).sum { :k |\n\t\t\t(-1.0 ^ (k - 1.0)) / (k ^ s)\n\t\t};\n\t\tlet c = 1.0 / (2.0 ^ n);\n\t\tlet d = (n + 1).to(2 * n).sum { :k |\n\t\t\t((-1.0 ^ (k - 1.0)) * e(k - n)) / (k ^ s)\n\t\t};\n\t\ta * (b + (c * d))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "hypergeometric2F1",
  ["a", "b", "c", "z"],
  sl.annotateFunction(function (_a, _b, _c, _z) {
    /* Statements */
    let _tolerance = _times_2(1.0, _power_2(10.0, -10.0));
    let _iterationLimit = 1000.0;
    let _term = _solidus_2(_asterisk_2(_asterisk_2(_a, _b), _z), _c);
    let _value = _plusSign_2(1.0, _term);
    let _n = 1.0;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_abs_1(_term), _tolerance),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_n, _iterationLimit);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _a = _plusSign_2(_a, 1.0);
        _b = _plusSign_2(_b, 1.0);
        _c = _plusSign_2(_c, 1.0);
        _n = _plusSign_2(_n, 1.0);
        _term = _asterisk_2(
          _term,
          _solidus_2(_solidus_2(_asterisk_2(_asterisk_2(_a, _b), _z), _c), _n),
        );
        return _value = _plusSign_2(_value, _term);
      }, []),
    );
    return _value;
  }, ["a", "b", "c", "z"]),
  "{ :a :b :c :z |\n\t\t/* Not implemented directly at Fraction. */\n\t\tlet tolerance = 1.0E-10;\n\t\tlet iterationLimit = 1000.0;\n\t\tlet term = a * b * z / c;\n\t\tlet value = 1.0 + term;\n\t\tlet n = 1.0;\n\t\t{\n\t\t\tterm.abs > tolerance & {\n\t\t\t\tn < iterationLimit\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\ta := a + 1.0;\n\t\t\tb := b + 1.0;\n\t\t\tc := c + 1.0;\n\t\t\tn := n + 1.0;\n\t\t\tterm := term * (a * b * z / c / n);\n\t\t\tvalue := value + term\n\t\t};\n\t\tvalue\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "SpecialFunctions",
  "hypergeometric2F1",
  ["a", "b", "c", "z"],
  sl.annotateFunction(function (_a, _b, _c, _z) {
    /* Statements */
    let _tolerance = _times_2(1.0, _power_2(10.0, -10.0));
    let _iterationLimit = 1000.0;
    let _term = _solidus_2(_asterisk_2(_asterisk_2(_a, _b), _z), _c);
    let _value = _plusSign_2(1.0, _term);
    let _n = 1.0;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_abs_1(_term), _tolerance),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_n, _iterationLimit);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _a = _plusSign_2(_a, 1.0);
        _b = _plusSign_2(_b, 1.0);
        _c = _plusSign_2(_c, 1.0);
        _n = _plusSign_2(_n, 1.0);
        _term = _asterisk_2(
          _term,
          _solidus_2(_solidus_2(_asterisk_2(_asterisk_2(_a, _b), _z), _c), _n),
        );
        return _value = _plusSign_2(_value, _term);
      }, []),
    );
    return _value;
  }, ["a", "b", "c", "z"]),
  "{ :a :b :c :z |\n\t\t/* Not implemented directly at Fraction. */\n\t\tlet tolerance = 1.0E-10;\n\t\tlet iterationLimit = 1000.0;\n\t\tlet term = a * b * z / c;\n\t\tlet value = 1.0 + term;\n\t\tlet n = 1.0;\n\t\t{\n\t\t\tterm.abs > tolerance & {\n\t\t\t\tn < iterationLimit\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\ta := a + 1.0;\n\t\t\tb := b + 1.0;\n\t\t\tc := c + 1.0;\n\t\t\tn := n + 1.0;\n\t\t\tterm := term * (a * b * z / c / n);\n\t\t\tvalue := value + term\n\t\t};\n\t\tvalue\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "ellipticE",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_m, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_m, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_m, "ellipticE: invalid m");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = 0n;
        let _limit = 50n;
        let _kPrime = _sqrt_1(_hyphenMinus_2(1n, _m));
        let _a0 = _one_1(_m);
        let _g0 = _kPrime;
        let _aN = _a0;
        let _gN = _g0;
        let _t = 0.25;
        let _partialSum = _hyphenMinus_2(1n, _asterisk_2(0.5, _m));
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _not_1(_isVeryClose_2(_aN, _gN)),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSign_2(_i, _limit);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _hyphenMinus_2(_aN, _gN);
            _partialSum = _hyphenMinus_2(
              _partialSum,
              _asterisk_2(_asterisk_2(_t, _d), _d),
            );
            _t = _asterisk_2(_t, 2n);
            _a0 = _asterisk_2(0.5, _plusSign_2(_aN, _gN));
            _g0 = _sqrt_1(_asterisk_2(_aN, _gN));
            _aN = _a0;
            _gN = _g0;
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        _ifTrue_2(
          _equalsSign_2(_i, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _warning_2(_m, "ellipticE: did not converge");
          }, []),
        );
        return _solidus_2(_asterisk_2(_pi_1(0.5), _partialSum), _aN);
      }, []),
    );
  }, ["m"]),
  "{ :m |\n\t\t/* https://github.com/duetosymmetry/elliptic-integrals-js */\n\t\t(m >= 1).if {\n\t\t\t(m = 1).if {\n\t\t\t\t1\n\t\t\t} {\n\t\t\t\tm.error('ellipticE: invalid m')\n\t\t\t}\n\t\t} {\n\t\t\tlet i = 0;\n\t\t\tlet limit = 50;\n\t\t\tlet kPrime = (1 - m).sqrt;\n\t\t\tlet a0 = m.one;\n\t\t\tlet g0 = kPrime;\n\t\t\tlet aN = a0;\n\t\t\tlet gN = g0;\n\t\t\tlet t = 0.25;\n\t\t\tlet partialSum = 1 - (0.5 * m);\n\t\t\t{ aN.isVeryClose(gN).not & { i < limit } }.whileTrue {\n\t\t\t\tlet d = aN - gN;\n\t\t\t\tpartialSum := partialSum - (t * d * d);\n\t\t\t\tt := t * 2;\n\t\t\t\ta0 := 0.5 * (aN + gN);\n\t\t\t\tg0 := (aN * gN).sqrt;\n\t\t\t\taN := a0;\n\t\t\t\tgN := g0;\n\t\t\t\ti := i + 1\n\t\t\t};\n\t\t\t(i = limit).ifTrue {\n\t\t\t\tm.warning('ellipticE: did not converge')\n\t\t\t};\n\t\t\t0.5.pi * partialSum / aN\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "ellipticE",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_m, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_m, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_m, "ellipticE: invalid m");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = 0n;
        let _limit = 50n;
        let _kPrime = _sqrt_1(_hyphenMinus_2(1n, _m));
        let _a0 = _one_1(_m);
        let _g0 = _kPrime;
        let _aN = _a0;
        let _gN = _g0;
        let _t = 0.25;
        let _partialSum = _hyphenMinus_2(1n, _asterisk_2(0.5, _m));
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _not_1(_isVeryClose_2(_aN, _gN)),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSign_2(_i, _limit);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _hyphenMinus_2(_aN, _gN);
            _partialSum = _hyphenMinus_2(
              _partialSum,
              _asterisk_2(_asterisk_2(_t, _d), _d),
            );
            _t = _asterisk_2(_t, 2n);
            _a0 = _asterisk_2(0.5, _plusSign_2(_aN, _gN));
            _g0 = _sqrt_1(_asterisk_2(_aN, _gN));
            _aN = _a0;
            _gN = _g0;
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        _ifTrue_2(
          _equalsSign_2(_i, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _warning_2(_m, "ellipticE: did not converge");
          }, []),
        );
        return _solidus_2(_asterisk_2(_pi_1(0.5), _partialSum), _aN);
      }, []),
    );
  }, ["m"]),
  "{ :m |\n\t\t/* https://github.com/duetosymmetry/elliptic-integrals-js */\n\t\t(m >= 1).if {\n\t\t\t(m = 1).if {\n\t\t\t\t1\n\t\t\t} {\n\t\t\t\tm.error('ellipticE: invalid m')\n\t\t\t}\n\t\t} {\n\t\t\tlet i = 0;\n\t\t\tlet limit = 50;\n\t\t\tlet kPrime = (1 - m).sqrt;\n\t\t\tlet a0 = m.one;\n\t\t\tlet g0 = kPrime;\n\t\t\tlet aN = a0;\n\t\t\tlet gN = g0;\n\t\t\tlet t = 0.25;\n\t\t\tlet partialSum = 1 - (0.5 * m);\n\t\t\t{ aN.isVeryClose(gN).not & { i < limit } }.whileTrue {\n\t\t\t\tlet d = aN - gN;\n\t\t\t\tpartialSum := partialSum - (t * d * d);\n\t\t\t\tt := t * 2;\n\t\t\t\ta0 := 0.5 * (aN + gN);\n\t\t\t\tg0 := (aN * gN).sqrt;\n\t\t\t\taN := a0;\n\t\t\t\tgN := g0;\n\t\t\t\ti := i + 1\n\t\t\t};\n\t\t\t(i = limit).ifTrue {\n\t\t\t\tm.warning('ellipticE: did not converge')\n\t\t\t};\n\t\t\t0.5.pi * partialSum / aN\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "ellipticE",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_m, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_m, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_m, "ellipticE: invalid m");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = 0n;
        let _limit = 50n;
        let _kPrime = _sqrt_1(_hyphenMinus_2(1n, _m));
        let _a0 = _one_1(_m);
        let _g0 = _kPrime;
        let _aN = _a0;
        let _gN = _g0;
        let _t = 0.25;
        let _partialSum = _hyphenMinus_2(1n, _asterisk_2(0.5, _m));
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _not_1(_isVeryClose_2(_aN, _gN)),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSign_2(_i, _limit);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _hyphenMinus_2(_aN, _gN);
            _partialSum = _hyphenMinus_2(
              _partialSum,
              _asterisk_2(_asterisk_2(_t, _d), _d),
            );
            _t = _asterisk_2(_t, 2n);
            _a0 = _asterisk_2(0.5, _plusSign_2(_aN, _gN));
            _g0 = _sqrt_1(_asterisk_2(_aN, _gN));
            _aN = _a0;
            _gN = _g0;
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        _ifTrue_2(
          _equalsSign_2(_i, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _warning_2(_m, "ellipticE: did not converge");
          }, []),
        );
        return _solidus_2(_asterisk_2(_pi_1(0.5), _partialSum), _aN);
      }, []),
    );
  }, ["m"]),
  "{ :m |\n\t\t/* https://github.com/duetosymmetry/elliptic-integrals-js */\n\t\t(m >= 1).if {\n\t\t\t(m = 1).if {\n\t\t\t\t1\n\t\t\t} {\n\t\t\t\tm.error('ellipticE: invalid m')\n\t\t\t}\n\t\t} {\n\t\t\tlet i = 0;\n\t\t\tlet limit = 50;\n\t\t\tlet kPrime = (1 - m).sqrt;\n\t\t\tlet a0 = m.one;\n\t\t\tlet g0 = kPrime;\n\t\t\tlet aN = a0;\n\t\t\tlet gN = g0;\n\t\t\tlet t = 0.25;\n\t\t\tlet partialSum = 1 - (0.5 * m);\n\t\t\t{ aN.isVeryClose(gN).not & { i < limit } }.whileTrue {\n\t\t\t\tlet d = aN - gN;\n\t\t\t\tpartialSum := partialSum - (t * d * d);\n\t\t\t\tt := t * 2;\n\t\t\t\ta0 := 0.5 * (aN + gN);\n\t\t\t\tg0 := (aN * gN).sqrt;\n\t\t\t\taN := a0;\n\t\t\t\tgN := g0;\n\t\t\t\ti := i + 1\n\t\t\t};\n\t\t\t(i = limit).ifTrue {\n\t\t\t\tm.warning('ellipticE: did not converge')\n\t\t\t};\n\t\t\t0.5.pi * partialSum / aN\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "ellipticK",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _solidus_2(
      _pi_1(1n),
      _asterisk_2(
        2n,
        _arithmeticGeometricMean_2(1n, _sqrt_1(_hyphenMinus_2(1n, _m))),
      ),
    );
  }, ["m"]),
  "{ :m |\n\t\t1.pi / (2 * arithmeticGeometricMean(1, (1 - m).sqrt))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "ellipticK",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _solidus_2(
      _pi_1(1n),
      _asterisk_2(
        2n,
        _arithmeticGeometricMean_2(1n, _sqrt_1(_hyphenMinus_2(1n, _m))),
      ),
    );
  }, ["m"]),
  "{ :m |\n\t\t1.pi / (2 * arithmeticGeometricMean(1, (1 - m).sqrt))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "ellipticK",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _solidus_2(
      _pi_1(1n),
      _asterisk_2(
        2n,
        _arithmeticGeometricMean_2(1n, _sqrt_1(_hyphenMinus_2(1n, _m))),
      ),
    );
  }, ["m"]),
  "{ :m |\n\t\t1.pi / (2 * arithmeticGeometricMean(1, (1 - m).sqrt))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "ellipticNomeQ",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _exp_1(
      _solidus_2(
        _asterisk_2(_pi_1(-1n), _ellipticK_1(_hyphenMinus_2(1n, _m))),
        _ellipticK_1(_m),
      ),
    );
  }, ["m"]),
  "{ :m |\n\t\t(-1.pi * (1 - m).ellipticK / m.ellipticK).exp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "ellipticNomeQ",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _exp_1(
      _solidus_2(
        _asterisk_2(_pi_1(-1n), _ellipticK_1(_hyphenMinus_2(1n, _m))),
        _ellipticK_1(_m),
      ),
    );
  }, ["m"]),
  "{ :m |\n\t\t(-1.pi * (1 - m).ellipticK / m.ellipticK).exp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "ellipticNomeQ",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _exp_1(
      _solidus_2(
        _asterisk_2(_pi_1(-1n), _ellipticK_1(_hyphenMinus_2(1n, _m))),
        _ellipticK_1(_m),
      ),
    );
  }, ["m"]),
  "{ :m |\n\t\t(-1.pi * (1 - m).ellipticK / m.ellipticK).exp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "ellipticPi",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    let _i = 0n;
    let _limit = 50n;
    let _kPrime = _sqrt_1(_hyphenMinus_2(1n, _m));
    let _a0 = 1n;
    let _g0 = _kPrime;
    let _zeta0 = 0n;
    let _aN = _a0;
    let _gN = _g0;
    let _deltaN = _solidus_2(_hyphenMinus_2(1n, _n), _kPrime);
    let _epsilon = _solidus_2(_n, _hyphenMinus_2(1n, _n));
    let _zetaN = _zeta0;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _verticalLine_2(
            _not_1(_isVeryClose_2(_aN, _gN)),
            sl.annotateFunction(function () {
              /* Statements */
              return _not_1(_isVeryClose_2(_deltaN, 1n));
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_i, _limit);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _zeta0 = _asterisk_2(0.5, _plusSign_2(_epsilon, _zetaN));
        _epsilon = _solidus_2(
          _plusSign_2(_asterisk_2(_deltaN, _epsilon), _zetaN),
          _plusSign_2(1n, _deltaN),
        );
        _zetaN = _zeta0;
        _a0 = _asterisk_2(0.5, _plusSign_2(_aN, _gN));
        _g0 = _sqrt_1(_asterisk_2(_aN, _gN));
        _aN = _a0;
        _gN = _g0;
        _deltaN = _asterisk_2(
          _solidus_2(_asterisk_2(0.25, _gN), _aN),
          _plusSign_2(_plusSign_2(2n, _deltaN), _solidus_2(1n, _deltaN)),
        );
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    _ifTrue_2(
      _equalsSign_2(_i, _limit),
      sl.annotateFunction(function () {
        /* Statements */
        return _warning_2(
          [_n, _m],
          _DoubleQuotedString_1("ellipticPi: did not converge"),
        );
      }, []),
    );
    return _asterisk_2(_solidus_2(_pi_1(0.5), _aN), _plusSign_2(1n, _zetaN));
  }, ["n", "m"]),
  '{ :n :m |\n\t\t/* https://github.com/duetosymmetry/elliptic-integrals-js */\n\t\tlet i = 0;\n\t\tlet limit = 50;\n\t\tlet kPrime = (1 - m).sqrt;\n\t\tlet a0 = 1;\n\t\tlet g0 = kPrime;\n\t\tlet zeta0 = 0;\n\t\tlet aN = a0;\n\t\tlet gN = g0;\n\t\tlet deltaN = (1 - n) / kPrime;\n\t\tlet epsilon = n / (1 - n);\n\t\tlet zetaN = zeta0;\n\t\t{ aN.isVeryClose(gN).not | { deltaN.isVeryClose(1).not } & { i < limit } }.whileTrue {\n\t\t\tzeta0 := 0.5 * (epsilon + zetaN);\n\t\t\tepsilon := (deltaN * epsilon + zetaN) / (1 + deltaN);\n\t\t\tzetaN := zeta0;\n\t\t\ta0 := 0.5 * (aN + gN);\n\t\t\tg0 := (aN *gN).sqrt;\n\t\t\taN := a0;\n\t\t\tgN := g0;\n\t\t\tdeltaN := 0.25 * gN / aN * (2 + deltaN + (1 / deltaN));\n\t\t\ti := i + 1\n\t\t};\n\t\t(i = limit).ifTrue {\n\t\t\t[n, m].warning("ellipticPi: did not converge")\n\t\t};\n\t\t0.5.pi / aN * (1 + zetaN)\n\t}',
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "ellipticPi",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    let _i = 0n;
    let _limit = 50n;
    let _kPrime = _sqrt_1(_hyphenMinus_2(1n, _m));
    let _a0 = 1n;
    let _g0 = _kPrime;
    let _zeta0 = 0n;
    let _aN = _a0;
    let _gN = _g0;
    let _deltaN = _solidus_2(_hyphenMinus_2(1n, _n), _kPrime);
    let _epsilon = _solidus_2(_n, _hyphenMinus_2(1n, _n));
    let _zetaN = _zeta0;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _verticalLine_2(
            _not_1(_isVeryClose_2(_aN, _gN)),
            sl.annotateFunction(function () {
              /* Statements */
              return _not_1(_isVeryClose_2(_deltaN, 1n));
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_i, _limit);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _zeta0 = _asterisk_2(0.5, _plusSign_2(_epsilon, _zetaN));
        _epsilon = _solidus_2(
          _plusSign_2(_asterisk_2(_deltaN, _epsilon), _zetaN),
          _plusSign_2(1n, _deltaN),
        );
        _zetaN = _zeta0;
        _a0 = _asterisk_2(0.5, _plusSign_2(_aN, _gN));
        _g0 = _sqrt_1(_asterisk_2(_aN, _gN));
        _aN = _a0;
        _gN = _g0;
        _deltaN = _asterisk_2(
          _solidus_2(_asterisk_2(0.25, _gN), _aN),
          _plusSign_2(_plusSign_2(2n, _deltaN), _solidus_2(1n, _deltaN)),
        );
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    _ifTrue_2(
      _equalsSign_2(_i, _limit),
      sl.annotateFunction(function () {
        /* Statements */
        return _warning_2(
          [_n, _m],
          _DoubleQuotedString_1("ellipticPi: did not converge"),
        );
      }, []),
    );
    return _asterisk_2(_solidus_2(_pi_1(0.5), _aN), _plusSign_2(1n, _zetaN));
  }, ["n", "m"]),
  '{ :n :m |\n\t\t/* https://github.com/duetosymmetry/elliptic-integrals-js */\n\t\tlet i = 0;\n\t\tlet limit = 50;\n\t\tlet kPrime = (1 - m).sqrt;\n\t\tlet a0 = 1;\n\t\tlet g0 = kPrime;\n\t\tlet zeta0 = 0;\n\t\tlet aN = a0;\n\t\tlet gN = g0;\n\t\tlet deltaN = (1 - n) / kPrime;\n\t\tlet epsilon = n / (1 - n);\n\t\tlet zetaN = zeta0;\n\t\t{ aN.isVeryClose(gN).not | { deltaN.isVeryClose(1).not } & { i < limit } }.whileTrue {\n\t\t\tzeta0 := 0.5 * (epsilon + zetaN);\n\t\t\tepsilon := (deltaN * epsilon + zetaN) / (1 + deltaN);\n\t\t\tzetaN := zeta0;\n\t\t\ta0 := 0.5 * (aN + gN);\n\t\t\tg0 := (aN *gN).sqrt;\n\t\t\taN := a0;\n\t\t\tgN := g0;\n\t\t\tdeltaN := 0.25 * gN / aN * (2 + deltaN + (1 / deltaN));\n\t\t\ti := i + 1\n\t\t};\n\t\t(i = limit).ifTrue {\n\t\t\t[n, m].warning("ellipticPi: did not converge")\n\t\t};\n\t\t0.5.pi / aN * (1 + zetaN)\n\t}',
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "ellipticPi",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    let _i = 0n;
    let _limit = 50n;
    let _kPrime = _sqrt_1(_hyphenMinus_2(1n, _m));
    let _a0 = 1n;
    let _g0 = _kPrime;
    let _zeta0 = 0n;
    let _aN = _a0;
    let _gN = _g0;
    let _deltaN = _solidus_2(_hyphenMinus_2(1n, _n), _kPrime);
    let _epsilon = _solidus_2(_n, _hyphenMinus_2(1n, _n));
    let _zetaN = _zeta0;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _verticalLine_2(
            _not_1(_isVeryClose_2(_aN, _gN)),
            sl.annotateFunction(function () {
              /* Statements */
              return _not_1(_isVeryClose_2(_deltaN, 1n));
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_i, _limit);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _zeta0 = _asterisk_2(0.5, _plusSign_2(_epsilon, _zetaN));
        _epsilon = _solidus_2(
          _plusSign_2(_asterisk_2(_deltaN, _epsilon), _zetaN),
          _plusSign_2(1n, _deltaN),
        );
        _zetaN = _zeta0;
        _a0 = _asterisk_2(0.5, _plusSign_2(_aN, _gN));
        _g0 = _sqrt_1(_asterisk_2(_aN, _gN));
        _aN = _a0;
        _gN = _g0;
        _deltaN = _asterisk_2(
          _solidus_2(_asterisk_2(0.25, _gN), _aN),
          _plusSign_2(_plusSign_2(2n, _deltaN), _solidus_2(1n, _deltaN)),
        );
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    _ifTrue_2(
      _equalsSign_2(_i, _limit),
      sl.annotateFunction(function () {
        /* Statements */
        return _warning_2(
          [_n, _m],
          _DoubleQuotedString_1("ellipticPi: did not converge"),
        );
      }, []),
    );
    return _asterisk_2(_solidus_2(_pi_1(0.5), _aN), _plusSign_2(1n, _zetaN));
  }, ["n", "m"]),
  '{ :n :m |\n\t\t/* https://github.com/duetosymmetry/elliptic-integrals-js */\n\t\tlet i = 0;\n\t\tlet limit = 50;\n\t\tlet kPrime = (1 - m).sqrt;\n\t\tlet a0 = 1;\n\t\tlet g0 = kPrime;\n\t\tlet zeta0 = 0;\n\t\tlet aN = a0;\n\t\tlet gN = g0;\n\t\tlet deltaN = (1 - n) / kPrime;\n\t\tlet epsilon = n / (1 - n);\n\t\tlet zetaN = zeta0;\n\t\t{ aN.isVeryClose(gN).not | { deltaN.isVeryClose(1).not } & { i < limit } }.whileTrue {\n\t\t\tzeta0 := 0.5 * (epsilon + zetaN);\n\t\t\tepsilon := (deltaN * epsilon + zetaN) / (1 + deltaN);\n\t\t\tzetaN := zeta0;\n\t\t\ta0 := 0.5 * (aN + gN);\n\t\t\tg0 := (aN *gN).sqrt;\n\t\t\taN := a0;\n\t\t\tgN := g0;\n\t\t\tdeltaN := 0.25 * gN / aN * (2 + deltaN + (1 / deltaN));\n\t\t\ti := i + 1\n\t\t};\n\t\t(i = limit).ifTrue {\n\t\t\t[n, m].warning("ellipticPi: did not converge")\n\t\t};\n\t\t0.5.pi / aN * (1 + zetaN)\n\t}',
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "ellipticTheta",
  ["a", "u", "q", "k"],
  sl.annotateFunction(function (_a, _u, _q, _k) {
    /* Statements */
    return _caseOf_2(_a, [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            2n,
            _sum_2(
              _Range_2(0n, _k),
              sl.annotateFunction(function (_n) {
                /* Statements */
                return _asterisk_2(
                  _asterisk_2(
                    _circumflexAccent_2(-1n, _n),
                    _circumflexAccent_2(
                      _q,
                      _circumflexAccent_2(_plusSign_2(_n, 0.5), 2n),
                    ),
                  ),
                  _sin_1(_asterisk_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _u)),
                );
              }, ["n"]),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            2n,
            _sum_2(
              _Range_2(0n, _k),
              sl.annotateFunction(function (_n) {
                /* Statements */
                return _asterisk_2(
                  _circumflexAccent_2(
                    _q,
                    _circumflexAccent_2(_plusSign_2(_n, 0.5), 2n),
                  ),
                  _cos_1(_asterisk_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _u)),
                );
              }, ["n"]),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            1n,
            _asterisk_2(
              2n,
              _sum_2(
                _Range_2(1n, _plusSign_2(_k, 1n)),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _circumflexAccent_2(_q, _circumflexAccent_2(_n, 2n)),
                    _cos_1(_asterisk_2(_asterisk_2(2n, _n), _u)),
                  );
                }, ["n"]),
              ),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        4n,
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            1n,
            _asterisk_2(
              2n,
              _sum_2(
                _Range_2(1n, _plusSign_2(_k, 1n)),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _asterisk_2(
                      _circumflexAccent_2(-1n, _n),
                      _circumflexAccent_2(_q, _circumflexAccent_2(_n, 2n)),
                    ),
                    _cos_1(_asterisk_2(_asterisk_2(2n, _n), _u)),
                  );
                }, ["n"]),
              ),
            ),
          );
        }, []),
      ),
    ]);
  }, ["a", "u", "q", "k"]),
  "{ :a :u :q :k |\n\t\ta.caseOf(\n\t\t\t[\n\t\t\t\t1 -> {\n\t\t\t\t\t2 * Range(0, k).sum { :n |\n\t\t\t\t\t\t(-1 ^ n)\n\t\t\t\t\t\t*\n\t\t\t\t\t\t(q ^ ((n + 0.5) ^ 2))\n\t\t\t\t\t\t*\n\t\t\t\t\t\t((2 * n + 1) * u).sin\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\t2 * Range(0, k).sum { :n |\n\t\t\t\t\t\t(q ^ ((n + 0.5) ^ 2)) * ((2 * n + 1) * u).cos\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t3 -> {\n\t\t\t\t\t1 + (\n\t\t\t\t\t\t2 * Range(1, k + 1).sum { :n |\n\t\t\t\t\t\t\t(q ^ (n ^ 2)) * (2 * n * u).cos\n\t\t\t\t\t\t}\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t4 -> {\n\t\t\t\t\t1 + (\n\t\t\t\t\t\t2 * Range(1, k + 1).sum { :n |\n\t\t\t\t\t\t\t(-1 ^ n) * (q ^ (n ^ 2)) * (2 * n * u).cos\n\t\t\t\t\t\t}\n\t\t\t\t\t)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "ellipticTheta",
  ["a", "u", "q", "k"],
  sl.annotateFunction(function (_a, _u, _q, _k) {
    /* Statements */
    return _caseOf_2(_a, [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            2n,
            _sum_2(
              _Range_2(0n, _k),
              sl.annotateFunction(function (_n) {
                /* Statements */
                return _asterisk_2(
                  _asterisk_2(
                    _circumflexAccent_2(-1n, _n),
                    _circumflexAccent_2(
                      _q,
                      _circumflexAccent_2(_plusSign_2(_n, 0.5), 2n),
                    ),
                  ),
                  _sin_1(_asterisk_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _u)),
                );
              }, ["n"]),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            2n,
            _sum_2(
              _Range_2(0n, _k),
              sl.annotateFunction(function (_n) {
                /* Statements */
                return _asterisk_2(
                  _circumflexAccent_2(
                    _q,
                    _circumflexAccent_2(_plusSign_2(_n, 0.5), 2n),
                  ),
                  _cos_1(_asterisk_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _u)),
                );
              }, ["n"]),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            1n,
            _asterisk_2(
              2n,
              _sum_2(
                _Range_2(1n, _plusSign_2(_k, 1n)),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _circumflexAccent_2(_q, _circumflexAccent_2(_n, 2n)),
                    _cos_1(_asterisk_2(_asterisk_2(2n, _n), _u)),
                  );
                }, ["n"]),
              ),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        4n,
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            1n,
            _asterisk_2(
              2n,
              _sum_2(
                _Range_2(1n, _plusSign_2(_k, 1n)),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _asterisk_2(
                      _circumflexAccent_2(-1n, _n),
                      _circumflexAccent_2(_q, _circumflexAccent_2(_n, 2n)),
                    ),
                    _cos_1(_asterisk_2(_asterisk_2(2n, _n), _u)),
                  );
                }, ["n"]),
              ),
            ),
          );
        }, []),
      ),
    ]);
  }, ["a", "u", "q", "k"]),
  "{ :a :u :q :k |\n\t\ta.caseOf(\n\t\t\t[\n\t\t\t\t1 -> {\n\t\t\t\t\t2 * Range(0, k).sum { :n |\n\t\t\t\t\t\t(-1 ^ n)\n\t\t\t\t\t\t*\n\t\t\t\t\t\t(q ^ ((n + 0.5) ^ 2))\n\t\t\t\t\t\t*\n\t\t\t\t\t\t((2 * n + 1) * u).sin\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\t2 * Range(0, k).sum { :n |\n\t\t\t\t\t\t(q ^ ((n + 0.5) ^ 2)) * ((2 * n + 1) * u).cos\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t3 -> {\n\t\t\t\t\t1 + (\n\t\t\t\t\t\t2 * Range(1, k + 1).sum { :n |\n\t\t\t\t\t\t\t(q ^ (n ^ 2)) * (2 * n * u).cos\n\t\t\t\t\t\t}\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t4 -> {\n\t\t\t\t\t1 + (\n\t\t\t\t\t\t2 * Range(1, k + 1).sum { :n |\n\t\t\t\t\t\t\t(-1 ^ n) * (q ^ (n ^ 2)) * (2 * n * u).cos\n\t\t\t\t\t\t}\n\t\t\t\t\t)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "ellipticTheta",
  ["a", "u", "q", "k"],
  sl.annotateFunction(function (_a, _u, _q, _k) {
    /* Statements */
    return _caseOf_2(_a, [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            2n,
            _sum_2(
              _Range_2(0n, _k),
              sl.annotateFunction(function (_n) {
                /* Statements */
                return _asterisk_2(
                  _asterisk_2(
                    _circumflexAccent_2(-1n, _n),
                    _circumflexAccent_2(
                      _q,
                      _circumflexAccent_2(_plusSign_2(_n, 0.5), 2n),
                    ),
                  ),
                  _sin_1(_asterisk_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _u)),
                );
              }, ["n"]),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            2n,
            _sum_2(
              _Range_2(0n, _k),
              sl.annotateFunction(function (_n) {
                /* Statements */
                return _asterisk_2(
                  _circumflexAccent_2(
                    _q,
                    _circumflexAccent_2(_plusSign_2(_n, 0.5), 2n),
                  ),
                  _cos_1(_asterisk_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _u)),
                );
              }, ["n"]),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            1n,
            _asterisk_2(
              2n,
              _sum_2(
                _Range_2(1n, _plusSign_2(_k, 1n)),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _circumflexAccent_2(_q, _circumflexAccent_2(_n, 2n)),
                    _cos_1(_asterisk_2(_asterisk_2(2n, _n), _u)),
                  );
                }, ["n"]),
              ),
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        4n,
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            1n,
            _asterisk_2(
              2n,
              _sum_2(
                _Range_2(1n, _plusSign_2(_k, 1n)),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _asterisk_2(
                      _circumflexAccent_2(-1n, _n),
                      _circumflexAccent_2(_q, _circumflexAccent_2(_n, 2n)),
                    ),
                    _cos_1(_asterisk_2(_asterisk_2(2n, _n), _u)),
                  );
                }, ["n"]),
              ),
            ),
          );
        }, []),
      ),
    ]);
  }, ["a", "u", "q", "k"]),
  "{ :a :u :q :k |\n\t\ta.caseOf(\n\t\t\t[\n\t\t\t\t1 -> {\n\t\t\t\t\t2 * Range(0, k).sum { :n |\n\t\t\t\t\t\t(-1 ^ n)\n\t\t\t\t\t\t*\n\t\t\t\t\t\t(q ^ ((n + 0.5) ^ 2))\n\t\t\t\t\t\t*\n\t\t\t\t\t\t((2 * n + 1) * u).sin\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\t2 * Range(0, k).sum { :n |\n\t\t\t\t\t\t(q ^ ((n + 0.5) ^ 2)) * ((2 * n + 1) * u).cos\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t3 -> {\n\t\t\t\t\t1 + (\n\t\t\t\t\t\t2 * Range(1, k + 1).sum { :n |\n\t\t\t\t\t\t\t(q ^ (n ^ 2)) * (2 * n * u).cos\n\t\t\t\t\t\t}\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t4 -> {\n\t\t\t\t\t1 + (\n\t\t\t\t\t\t2 * Range(1, k + 1).sum { :n |\n\t\t\t\t\t\t\t(-1 ^ n) * (q ^ (n ^ 2)) * (2 * n * u).cos\n\t\t\t\t\t\t}\n\t\t\t\t\t)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "ellipticTheta",
  ["a", "u", "q"],
  sl.annotateFunction(function (_a, _u, _q) {
    /* Statements */
    let _k = 4n;
    return _ellipticTheta_4(_a, _u, _q, _k);
  }, ["a", "u", "q"]),
  "{ :a :u :q |\n\t\tlet k = 4;\n\t\tellipticTheta(a, u, q, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "ellipticTheta",
  ["a", "u", "q"],
  sl.annotateFunction(function (_a, _u, _q) {
    /* Statements */
    let _k = 4n;
    return _ellipticTheta_4(_a, _u, _q, _k);
  }, ["a", "u", "q"]),
  "{ :a :u :q |\n\t\tlet k = 4;\n\t\tellipticTheta(a, u, q, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "ellipticTheta",
  ["a", "u", "q"],
  sl.annotateFunction(function (_a, _u, _q) {
    /* Statements */
    let _k = 4n;
    return _ellipticTheta_4(_a, _u, _q, _k);
  }, ["a", "u", "q"]),
  "{ :a :u :q |\n\t\tlet k = 4;\n\t\tellipticTheta(a, u, q, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "jacobiCn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _cn = _at_2(_r, "cn");
    return _cn;
  }, ["u", "m"]),
  "{ :u :m |\n\t\tu := Float(u);\n\t\tm := Float(m);\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet cn = r['cn'];\n\t\tcn\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "jacobiCn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _cn = _at_2(_r, "cn");
    return _cn;
  }, ["u", "m"]),
  "{ :u :m |\n\t\tu := Float(u);\n\t\tm := Float(m);\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet cn = r['cn'];\n\t\tcn\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "jacobiCn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _cn = _at_2(_r, "cn");
    return _cn;
  }, ["u", "m"]),
  "{ :u :m |\n\t\tu := Float(u);\n\t\tm := Float(m);\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet cn = r['cn'];\n\t\tcn\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "jacobiDn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _dn = _at_2(_r, "dn");
    return _dn;
  }, ["u", "m"]),
  "{ :u :m |\n\t\tu := Float(u);\n\t\tm := Float(m);\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet dn = r['dn'];\n\t\tdn\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "jacobiDn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _dn = _at_2(_r, "dn");
    return _dn;
  }, ["u", "m"]),
  "{ :u :m |\n\t\tu := Float(u);\n\t\tm := Float(m);\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet dn = r['dn'];\n\t\tdn\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "jacobiDn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _dn = _at_2(_r, "dn");
    return _dn;
  }, ["u", "m"]),
  "{ :u :m |\n\t\tu := Float(u);\n\t\tm := Float(m);\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet dn = r['dn'];\n\t\tdn\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "jacobiSn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _modulo_2 = sl.annotateFunction(function (_v, _d) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_v, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _percentSign_2(_v, _d);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_d, _percentSign_2(_negate_1(_v), _d));
        }, []),
      );
    }, ["v", "d"]);
    sl.splArityCheck(_modulo_2, 2, "Initializer: _modulo_2");
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _sn = _at_2(_r, "sn");
    let _k = _ellipticKFukushima_1(_m);
    let _n = _modulo_2(_solidus_2(_u, _k), 4n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_n, 2.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_sn, -1.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sn;
      }, []),
    );
  }, ["u", "m"]),
  "{ :u Float :m Float |\n\t\tlet modulo = { :v :d |\n\t\t\t(v > 0.0).if {\n\t\t\t\tv % d\n\t\t\t} {\n\t\t\t\td - (-v % d)\n\t\t\t}\n\t\t};\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet sn = r['sn'];\n\t\tlet k = m.ellipticKFukushima;\n\t\tlet n = modulo(u / k, 4);\n\t\t(n >= 2.0).if {\n\t\t\tsn * -1.0\n\t\t} {\n\t\t\tsn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "jacobiSn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _modulo_2 = sl.annotateFunction(function (_v, _d) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_v, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _percentSign_2(_v, _d);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_d, _percentSign_2(_negate_1(_v), _d));
        }, []),
      );
    }, ["v", "d"]);
    sl.splArityCheck(_modulo_2, 2, "Initializer: _modulo_2");
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _sn = _at_2(_r, "sn");
    let _k = _ellipticKFukushima_1(_m);
    let _n = _modulo_2(_solidus_2(_u, _k), 4n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_n, 2.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_sn, -1.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sn;
      }, []),
    );
  }, ["u", "m"]),
  "{ :u Float :m Float |\n\t\tlet modulo = { :v :d |\n\t\t\t(v > 0.0).if {\n\t\t\t\tv % d\n\t\t\t} {\n\t\t\t\td - (-v % d)\n\t\t\t}\n\t\t};\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet sn = r['sn'];\n\t\tlet k = m.ellipticKFukushima;\n\t\tlet n = modulo(u / k, 4);\n\t\t(n >= 2.0).if {\n\t\t\tsn * -1.0\n\t\t} {\n\t\t\tsn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "jacobiSn",
  ["u", "m"],
  sl.annotateFunction(function (_u, _m) {
    /* Statements */
    _u = _Float_1(_u);
    _m = _Float_1(_m);
    let _modulo_2 = sl.annotateFunction(function (_v, _d) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_v, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _percentSign_2(_v, _d);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_d, _percentSign_2(_negate_1(_v), _d));
        }, []),
      );
    }, ["v", "d"]);
    sl.splArityCheck(_modulo_2, 2, "Initializer: _modulo_2");
    let _r = _jacobianEllipticFunctions_2(_u, _m);
    let _sn = _at_2(_r, "sn");
    let _k = _ellipticKFukushima_1(_m);
    let _n = _modulo_2(_solidus_2(_u, _k), 4n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_n, 2.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_sn, -1.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sn;
      }, []),
    );
  }, ["u", "m"]),
  "{ :u Float :m Float |\n\t\tlet modulo = { :v :d |\n\t\t\t(v > 0.0).if {\n\t\t\t\tv % d\n\t\t\t} {\n\t\t\t\td - (-v % d)\n\t\t\t}\n\t\t};\n\t\tlet r = jacobianEllipticFunctions(u, m);\n\t\tlet sn = r['sn'];\n\t\tlet k = m.ellipticKFukushima;\n\t\tlet n = modulo(u / k, 4);\n\t\t(n >= 2.0).if {\n\t\t\tsn * -1.0\n\t\t} {\n\t\t\tsn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SpecialFunctions",
  "fabiusFunction",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _dyadicRationals_2 = sl.annotateFunction(function (_x, _n) {
      /* Statements */
      let _m = _circumflexAccent_2(2n, _n);
      return _toCollect_3(
        0n,
        _ceiling_1(_asterisk_2(_x, _m)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _solidus_2(_k, _m);
        }, ["k"]),
      );
    }, ["x", "n"]);
    sl.splArityCheck(_dyadicRationals_2, 2, "Initializer: _dyadicRationals_2");
    return _asterisk_2(
      _solidus_2(
        _circumflexAccent_2(
          2n,
          _solidus_2(_asterisk_2(_n, _plusSign_2(_n, 1n)), 2n),
        ),
        _factorial_1(_n),
      ),
      _sum_2(
        _dyadicRationals_2(_x, _n),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _circumflexAccent_2(
              -1n,
              _digitSum_2(
                _Integer_1(_asterisk_2(_k, _circumflexAccent_2(2n, _n))),
                2n,
              ),
            ),
            _circumflexAccent_2(_hyphenMinus_2(_x, _k), _n),
          );
        }, ["k"]),
      ),
    );
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet dyadicRationals = { :x :n |\n\t\t\tlet m = 2L ^ n;\n\t\t\t0L.toCollect((x * m).ceiling) { :k |\n\t\t\t\tk / m\n\t\t\t}\n\t\t};\n\t\t(2L ^ (n * (n + 1L) / 2L))\n\t\t/\n\t\tn.factorial\n\t\t*\n\t\tdyadicRationals(x, n).sum { :k |\n\t\t\t(\n\t\t\t\t-1L ^ digitSum(\n\t\t\t\t\tInteger(k * (2L ^ n)),\n\t\t\t\t\t2L\n\t\t\t\t)\n\t\t\t)\n\t\t\t*\n\t\t\t((x - k) ^ n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "SpecialFunctions",
  "fabiusFunction",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _dyadicRationals_2 = sl.annotateFunction(function (_x, _n) {
      /* Statements */
      let _m = _circumflexAccent_2(2n, _n);
      return _toCollect_3(
        0n,
        _ceiling_1(_asterisk_2(_x, _m)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _solidus_2(_k, _m);
        }, ["k"]),
      );
    }, ["x", "n"]);
    sl.splArityCheck(_dyadicRationals_2, 2, "Initializer: _dyadicRationals_2");
    return _asterisk_2(
      _solidus_2(
        _circumflexAccent_2(
          2n,
          _solidus_2(_asterisk_2(_n, _plusSign_2(_n, 1n)), 2n),
        ),
        _factorial_1(_n),
      ),
      _sum_2(
        _dyadicRationals_2(_x, _n),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _circumflexAccent_2(
              -1n,
              _digitSum_2(
                _Integer_1(_asterisk_2(_k, _circumflexAccent_2(2n, _n))),
                2n,
              ),
            ),
            _circumflexAccent_2(_hyphenMinus_2(_x, _k), _n),
          );
        }, ["k"]),
      ),
    );
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet dyadicRationals = { :x :n |\n\t\t\tlet m = 2L ^ n;\n\t\t\t0L.toCollect((x * m).ceiling) { :k |\n\t\t\t\tk / m\n\t\t\t}\n\t\t};\n\t\t(2L ^ (n * (n + 1L) / 2L))\n\t\t/\n\t\tn.factorial\n\t\t*\n\t\tdyadicRationals(x, n).sum { :k |\n\t\t\t(\n\t\t\t\t-1L ^ digitSum(\n\t\t\t\t\tInteger(k * (2L ^ n)),\n\t\t\t\t\t2L\n\t\t\t\t)\n\t\t\t)\n\t\t\t*\n\t\t\t((x - k) ^ n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SpecialFunctions",
  "fabiusFunction",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _dyadicRationals_2 = sl.annotateFunction(function (_x, _n) {
      /* Statements */
      let _m = _circumflexAccent_2(2n, _n);
      return _toCollect_3(
        0n,
        _ceiling_1(_asterisk_2(_x, _m)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _solidus_2(_k, _m);
        }, ["k"]),
      );
    }, ["x", "n"]);
    sl.splArityCheck(_dyadicRationals_2, 2, "Initializer: _dyadicRationals_2");
    return _asterisk_2(
      _solidus_2(
        _circumflexAccent_2(
          2n,
          _solidus_2(_asterisk_2(_n, _plusSign_2(_n, 1n)), 2n),
        ),
        _factorial_1(_n),
      ),
      _sum_2(
        _dyadicRationals_2(_x, _n),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _circumflexAccent_2(
              -1n,
              _digitSum_2(
                _Integer_1(_asterisk_2(_k, _circumflexAccent_2(2n, _n))),
                2n,
              ),
            ),
            _circumflexAccent_2(_hyphenMinus_2(_x, _k), _n),
          );
        }, ["k"]),
      ),
    );
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet dyadicRationals = { :x :n |\n\t\t\tlet m = 2L ^ n;\n\t\t\t0L.toCollect((x * m).ceiling) { :k |\n\t\t\t\tk / m\n\t\t\t}\n\t\t};\n\t\t(2L ^ (n * (n + 1L) / 2L))\n\t\t/\n\t\tn.factorial\n\t\t*\n\t\tdyadicRationals(x, n).sum { :k |\n\t\t\t(\n\t\t\t\t-1L ^ digitSum(\n\t\t\t\t\tInteger(k * (2L ^ n)),\n\t\t\t\t\t2L\n\t\t\t\t)\n\t\t\t)\n\t\t\t*\n\t\t\t((x - k) ^ n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SpecialFunctions",
  "fabiusFunction",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _fabiusFunction_2(_each, _n);
      }, ["each"]),
    );
  }, ["self", "n"]),
  "{ :self :n |\n\t\tself.collect { :each |\n\t\t\teach.fabiusFunction(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "SpecialFunctions",
  "hypergeometric2F1",
  ["a", "b", "c", "z"],
  sl.annotateFunction(function (_a, _b, _c, _z) {
    /* Statements */
    return _hypergeometric2F1_4(
      _Float_1(_a),
      _Float_1(_b),
      _Float_1(_c),
      _Float_1(_z),
    );
  }, ["a", "b", "c", "z"]),
  "{ :a :b :c :z |\n\t\thypergeometric2F1(\n\t\t\tFloat(a),\n\t\t\tFloat(b),\n\t\t\tFloat(c),\n\t\t\tFloat(z)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "SpecialFunctions",
  "lambertW",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _lambertW_1(_Float_1(_x));
  }, ["x"]),
  "{ :x |\n\t\tlambertW(Float(x))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "SpecialFunctions",
  "productLog",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _productLog_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tproductLog(Float(self))\n\t}",
);
