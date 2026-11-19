sl.extendTypeOrTraitWithMethod(
  "Float",
  "ApproximateMathFunctions",
  "blinnWyvillRaisedInvertedCosine",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _x2 = _asterisk_2(_x, _x);
    let _x4 = _asterisk_2(_x2, _x2);
    let _x6 = _asterisk_2(_x4, _x2);
    let _fa = _solidus_2(4.0, 9.0);
    let _fb = _solidus_2(17.0, 9.0);
    let _fc = _solidus_2(22.0, 9.0);
    return _plusSign_2(
      _hyphenMinus_2(_asterisk_2(_fa, _x6), _asterisk_2(_fb, _x4)),
      _asterisk_2(_fc, _x2),
    );
  }, ["x"]),
  "{ :x |\n\t\tlet x2 = x * x;\n\t\tlet x4 = x2 * x2;\n\t\tlet x6 = x4 * x2;\n\t\tlet fa = 4.0 / 9.0;\n\t\tlet fb = 17.0 / 9.0;\n\t\tlet fc = 22.0 / 9.0;\n\t\t(fa * x6) - (fb * x4) + (fc * x2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ApproximateMathFunctions",
  "cosApproximation",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _x2 = _asterisk_2(_x, _x);
    let _numerator = _negate_1(
      _plusSign_2(
        -39251520.0,
        _asterisk_2(
          _x2,
          _plusSign_2(
            18471600.0,
            _asterisk_2(
              _x2,
              _plusSign_2(-1075032.0, _asterisk_2(14615.0, _x2)),
            ),
          ),
        ),
      ),
    );
    let _denominator = _plusSign_2(
      39251520.0,
      _asterisk_2(
        _x2,
        _plusSign_2(
          1154160.0,
          _asterisk_2(_x2, _plusSign_2(16632.0, _asterisk_2(_x2, 127.0))),
        ),
      ),
    );
    return _solidus_2(_numerator, _denominator);
  }, ["x"]),
  "{ :x |\n\t\tlet x2 = x * x;\n\t\tlet numerator = (-39251520.0 + (x2 * (18471600.0 + (x2 * (-1075032.0 + (14615.0 * x2)))))).negate;\n\t\tlet denominator = 39251520.0 + (x2 * (1154160.0 + (x2 * (16632.0 + (x2 * 127.0)))));\n\t\tnumerator / denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ApproximateMathFunctions",
  "coshApproximation",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _x2 = _asterisk_2(_x, _x);
    let _numerator = _negate_1(
      _plusSign_2(
        39251520.0,
        _asterisk_2(
          _x2,
          _plusSign_2(
            18471600.0,
            _asterisk_2(_x2, _plusSign_2(1075032.0, _asterisk_2(14615.0, _x2))),
          ),
        ),
      ),
    );
    let _denominator = _plusSign_2(
      -39251520.0,
      _asterisk_2(
        _x2,
        _plusSign_2(
          1154160.0,
          _asterisk_2(_x2, _plusSign_2(-16632.0, _asterisk_2(127.0, _x2))),
        ),
      ),
    );
    return _solidus_2(_numerator, _denominator);
  }, ["x"]),
  "{ :x |\n\t\tlet x2 = x * x;\n\t\tlet numerator = (39251520.0 + (x2 * (18471600.0 + (x2 * (1075032.0 + (14615.0 * x2)))))).negate;\n\t\tlet denominator = -39251520.0 + (x2 * (1154160.0 + (x2 * (-16632.0 + (127.0 * x2)))));\n\t\tnumerator / denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ApproximateMathFunctions",
  "expApproximation",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _numerator = _plusSign_2(
      1680.0,
      _asterisk_2(
        _x,
        _plusSign_2(
          840.0,
          _asterisk_2(
            _x,
            _plusSign_2(180.0, _asterisk_2(_x, _plusSign_2(20.0, _x))),
          ),
        ),
      ),
    );
    let _denominator = _plusSign_2(
      1680.0,
      _asterisk_2(
        _x,
        _plusSign_2(
          -840.0,
          _asterisk_2(
            _x,
            _plusSign_2(180.0, _asterisk_2(_x, _plusSign_2(-20.0, _x))),
          ),
        ),
      ),
    );
    return _solidus_2(_numerator, _denominator);
  }, ["x"]),
  "{ :x |\n\t\tlet numerator = 1680.0 + (x * (840.0 + (x * (180.0 + (x * (20.0 + x))))));\n\t\tlet denominator = 1680.0 + (x *(-840.0 + (x * (180.0 + (x * (-20.0 + x))))));\n\t\tnumerator / denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ApproximateMathFunctions",
  "sinApproximation",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _x2 = _asterisk_2(_x, _x);
    let _numerator = _asterisk_2(
      _hyphenMinus_1(_x),
      _plusSign_2(
        -11511339840.0,
        _asterisk_2(
          _x2,
          _plusSign_2(
            1640635920.0,
            _asterisk_2(
              _x2,
              _plusSign_2(-52785432.0, _asterisk_2(_x2, 479249.0)),
            ),
          ),
        ),
      ),
    );
    let _denominator = _plusSign_2(
      11511339840.0,
      _asterisk_2(
        _x2,
        _plusSign_2(
          277920720.0,
          _asterisk_2(_x2, _plusSign_2(3177720.0, _asterisk_2(_x2, 18361.0))),
        ),
      ),
    );
    return _solidus_2(_numerator, _denominator);
  }, ["x"]),
  "{ :x |\n\t\tlet x2 = x * x;\n\t\tlet numerator = x.- * (-11511339840.0 + (x2 * (1640635920.0 + (x2 * (-52785432.0 + (x2 * 479249.0))))));\n\t\tlet denominator = 11511339840.0 + (x2 * (277920720.0 + (x2 * (3177720.0 + (x2 * 18361.0)))));\n\t\tnumerator / denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ApproximateMathFunctions",
  "sinhApproximation",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _x2 = _asterisk_2(_x, _x);
    let _numerator = _asterisk_2(
      _hyphenMinus_1(_x),
      _plusSign_2(
        11511339840.0,
        _asterisk_2(
          _x2,
          _plusSign_2(
            1640635920.0,
            _asterisk_2(
              _x2,
              _plusSign_2(52785432.0, _asterisk_2(_x2, 479249.0)),
            ),
          ),
        ),
      ),
    );
    let _denominator = _plusSign_2(
      -11511339840.0,
      _asterisk_2(
        _x2,
        _plusSign_2(
          277920720.0,
          _asterisk_2(_x2, _plusSign_2(-3177720.0, _asterisk_2(_x2, 18361.0))),
        ),
      ),
    );
    return _solidus_2(_numerator, _denominator);
  }, ["x"]),
  "{ :x |\n\t\tlet x2 = x * x;\n\t\tlet numerator = x.- * (11511339840.0 + (x2 * (1640635920.0 + (x2 * (52785432.0 + (x2 * 479249.0))))));\n\t\tlet denominator = -11511339840.0 + (x2 * (277920720.0 + (x2 * (-3177720.0 + (x2 * 18361.0)))));\n\t\tnumerator / denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ApproximateMathFunctions",
  "tanApproximation",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _x2 = _asterisk_2(_x, _x);
    let _numerator = _asterisk_2(
      _x,
      _plusSign_2(
        -135135.0,
        _asterisk_2(
          _x2,
          _plusSign_2(17325.0, _asterisk_2(_x2, _plusSign_2(-378.0, _x2))),
        ),
      ),
    );
    let _denominator = _plusSign_2(
      -135135.0,
      _asterisk_2(
        _x2,
        _plusSign_2(
          62370.0,
          _asterisk_2(_x2, _plusSign_2(-3150.0, _asterisk_2(28.0, _x2))),
        ),
      ),
    );
    return _solidus_2(_numerator, _denominator);
  }, ["x"]),
  "{ :x |\n\t\tlet x2 = x * x;\n\t\tlet numerator = x * (-135135.0 + (x2 * (17325.0 + (x2 * (-378.0 + x2)))));\n\t\tlet denominator = -135135.0 + (x2 * (62370.0 + (x2 * (-3150.0 + (28.0 * x2)))));\n\t\tnumerator / denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ApproximateMathFunctions",
  "tanhApproximation",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _x2 = _asterisk_2(_x, _x);
    let _numerator = _asterisk_2(
      _x,
      _plusSign_2(
        135135.0,
        _asterisk_2(
          _x2,
          _plusSign_2(17325.0, _asterisk_2(_x2, _plusSign_2(378.0, _x2))),
        ),
      ),
    );
    let _denominator = _plusSign_2(
      135135.0,
      _asterisk_2(
        _x2,
        _plusSign_2(
          62370.0,
          _asterisk_2(_x2, _plusSign_2(3150.0, _asterisk_2(28.0, _x2))),
        ),
      ),
    );
    return _solidus_2(_numerator, _denominator);
  }, ["x"]),
  "{ :x |\n\t\tlet x2 = x * x;\n\t\tlet numerator = x * (135135.0 + (x2 * (17325.0 + (x2 * (378.0 + x2)))));\n\t\tlet denominator = 135135.0 + (x2 * (62370.0 + (x2 * (3150.0 + (28.0 * x2)))));\n\t\tnumerator / denominator\n\t}",
);
