_declareMethodList_3(["Float"], "ApproximateMathFunctions", [[
  ["blinnWyvillRaisedInvertedCosine"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHgyID0geCAqIHg7CgkJbGV0IHg0ID0geDIgKiB4MjsKCQlsZXQgeDYgPSB4NCAqIHgyOwoJCWxldCBmYSA9IDQuMCAvIDkuMDsKCQlsZXQgZmIgPSAxNy4wIC8gOS4wOwoJCWxldCBmYyA9IDIyLjAgLyA5LjA7CgkJKGZhICogeDYpIC0gKGZiICogeDQpICsgKGZjICogeDIpCgl9",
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
], [
  ["cosApproximation"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHgyID0geCAqIHg7CgkJbGV0IG51bWVyYXRvciA9ICgtMzkyNTE1MjAuMCArICh4MiAqICgxODQ3MTYwMC4wICsgKHgyICogKC0xMDc1MDMyLjAgKyAoMTQ2MTUuMCAqIHgyKSkpKSkpLm5lZ2F0ZTsKCQlsZXQgZGVub21pbmF0b3IgPSAzOTI1MTUyMC4wICsgKHgyICogKDExNTQxNjAuMCArICh4MiAqICgxNjYzMi4wICsgKHgyICogMTI3LjApKSkpKTsKCQludW1lcmF0b3IgLyBkZW5vbWluYXRvcgoJfQ==",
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
], [
  ["coshApproximation"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHgyID0geCAqIHg7CgkJbGV0IG51bWVyYXRvciA9ICgzOTI1MTUyMC4wICsgKHgyICogKDE4NDcxNjAwLjAgKyAoeDIgKiAoMTA3NTAzMi4wICsgKDE0NjE1LjAgKiB4MikpKSkpKS5uZWdhdGU7CgkJbGV0IGRlbm9taW5hdG9yID0gLTM5MjUxNTIwLjAgKyAoeDIgKiAoMTE1NDE2MC4wICsgKHgyICogKC0xNjYzMi4wICsgKDEyNy4wICogeDIpKSkpKTsKCQludW1lcmF0b3IgLyBkZW5vbWluYXRvcgoJfQ==",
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
], [
  ["expApproximation"],
  ["x"],
  "eyA6eCB8CgkJbGV0IG51bWVyYXRvciA9IDE2ODAuMCArICh4ICogKDg0MC4wICsgKHggKiAoMTgwLjAgKyAoeCAqICgyMC4wICsgeCkpKSkpKTsKCQlsZXQgZGVub21pbmF0b3IgPSAxNjgwLjAgKyAoeCAqKC04NDAuMCArICh4ICogKDE4MC4wICsgKHggKiAoLTIwLjAgKyB4KSkpKSkpOwoJCW51bWVyYXRvciAvIGRlbm9taW5hdG9yCgl9",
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
], [
  ["sinApproximation"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHgyID0geCAqIHg7CgkJbGV0IG51bWVyYXRvciA9IHguLSAqICgtMTE1MTEzMzk4NDAuMCArICh4MiAqICgxNjQwNjM1OTIwLjAgKyAoeDIgKiAoLTUyNzg1NDMyLjAgKyAoeDIgKiA0NzkyNDkuMCkpKSkpKTsKCQlsZXQgZGVub21pbmF0b3IgPSAxMTUxMTMzOTg0MC4wICsgKHgyICogKDI3NzkyMDcyMC4wICsgKHgyICogKDMxNzc3MjAuMCArICh4MiAqIDE4MzYxLjApKSkpKTsKCQludW1lcmF0b3IgLyBkZW5vbWluYXRvcgoJfQ==",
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
], [
  ["sinhApproximation"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHgyID0geCAqIHg7CgkJbGV0IG51bWVyYXRvciA9IHguLSAqICgxMTUxMTMzOTg0MC4wICsgKHgyICogKDE2NDA2MzU5MjAuMCArICh4MiAqICg1Mjc4NTQzMi4wICsgKHgyICogNDc5MjQ5LjApKSkpKSk7CgkJbGV0IGRlbm9taW5hdG9yID0gLTExNTExMzM5ODQwLjAgKyAoeDIgKiAoMjc3OTIwNzIwLjAgKyAoeDIgKiAoLTMxNzc3MjAuMCArICh4MiAqIDE4MzYxLjApKSkpKTsKCQludW1lcmF0b3IgLyBkZW5vbWluYXRvcgoJfQ==",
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
], [
  ["tanApproximation"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHgyID0geCAqIHg7CgkJbGV0IG51bWVyYXRvciA9IHggKiAoLTEzNTEzNS4wICsgKHgyICogKDE3MzI1LjAgKyAoeDIgKiAoLTM3OC4wICsgeDIpKSkpKTsKCQlsZXQgZGVub21pbmF0b3IgPSAtMTM1MTM1LjAgKyAoeDIgKiAoNjIzNzAuMCArICh4MiAqICgtMzE1MC4wICsgKDI4LjAgKiB4MikpKSkpOwoJCW51bWVyYXRvciAvIGRlbm9taW5hdG9yCgl9",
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
], [
  ["tanhApproximation"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHgyID0geCAqIHg7CgkJbGV0IG51bWVyYXRvciA9IHggKiAoMTM1MTM1LjAgKyAoeDIgKiAoMTczMjUuMCArICh4MiAqICgzNzguMCArIHgyKSkpKSk7CgkJbGV0IGRlbm9taW5hdG9yID0gMTM1MTM1LjAgKyAoeDIgKiAoNjIzNzAuMCArICh4MiAqICgzMTUwLjAgKyAoMjguMCAqIHgyKSkpKSk7CgkJbnVtZXJhdG9yIC8gZGVub21pbmF0b3IKCX0=",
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
]]);
