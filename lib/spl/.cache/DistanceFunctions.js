_declareMethodList_3(["@Sequence"], "DistanceFunctions", [[
  ["binaryDistance"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJKHUgIT0gdikuYm9vbGUKCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _boole_1(_exclamationMarkEqualsSign_2(_u, _v));
  }, ["u", "v"]),
], [
  ["brayCurtisDistance"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCShzZWxmIC0gYUxpc3QpLmFicy5zdW0gLyAoc2VsZiArIGFMaXN0KS5hYnMuc3VtCgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _solidus_2(
      _sum_1(_abs_1(_hyphenMinus_2(_self, _aList))),
      _sum_1(_abs_1(_plusSign_2(_self, _aList))),
    );
  }, ["self", "aList"]),
], [
  ["canberraDistance"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCSgoc2VsZiAtIGFMaXN0KS5hYnMgLyAoc2VsZi5hYnMgKyBhTGlzdC5hYnMpKS5zdW0KCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _sum_1(
      _solidus_2(
        _abs_1(_hyphenMinus_2(_self, _aList)),
        _plusSign_2(_abs_1(_self), _abs_1(_aList)),
      ),
    );
  }, ["self", "aList"]),
], [
  ["chebyshevDistance"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLSBvcGVyYW5kKS5hYnMubWF4Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _max_1(_abs_1(_hyphenMinus_2(_self, _operand)));
  }, ["self", "operand"]),
], [
  ["chessboardDistance"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCShzZWxmIC0gYUxpc3QpLmFicy5tYXgKCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _max_1(_abs_1(_hyphenMinus_2(_self, _aList)));
  }, ["self", "aList"]),
], [
  ["cosineDistance"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJMS4wIC0gKHUuZG90KHYpIC8gKHUubm9ybSAqIHYubm9ybSkpCgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _hyphenMinus_2(
      1.0,
      _solidus_2(_dot_2(_u, _v), _asterisk_2(_norm_1(_u), _norm_1(_v))),
    );
  }, ["u", "v"]),
], [
  ["cosineSimilarity"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IHAgPSB1Lm5vcm07CgkJbGV0IHEgPSB2Lm5vcm07CgkJZG90UHJvZHVjdCh1LCB2KSAvIChwICogcSkKCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _p = _norm_1(_u);
    let _q = _norm_1(_v);
    return _solidus_2(_dotProduct_2(_u, _v), _asterisk_2(_p, _q));
  }, ["u", "v"]),
], [
  ["damerauLevenshteinDistance"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL2dpdGh1Yi5jb20vb2xlZ3NrbC9sZXZlbnNodGVpbiAqLwoJCWxldCBhID0gX3U7CgkJbGV0IGIgPSBfdjsKCQlsZXQgbWF0cml4ID0gW107CgkJZm9yIChsZXQgaSA9IDA7IGkgPD0gYS5sZW5ndGg7IGkgKz0gMSkgewoJCQltYXRyaXhbaV0gPSBbaV07CgkJfQoJCWZvciAobGV0IGkgPSAxOyBpIDw9IGIubGVuZ3RoOyBpICs9IDEpIHsKCQkJbWF0cml4WzBdW2ldID0gaTsKCQl9CgkJZm9yIChsZXQgaSA9IDE7IGkgPD0gYS5sZW5ndGg7IGkgKz0gMSkgewoJCQlmb3IgKGxldCBqID0gMTsgaiA8PSBiLmxlbmd0aDsgaiArPSAxKSB7CgkJCQlsZXQgY29zdCA9IChhW2kgLSAxXSA9PT0gYltqIC0gMV0pID8gMCA6IDE7CgkJCQltYXRyaXhbaV1bal0gPSAoCgkJCQkJKGkgPiAxICYmIGogPiAxKSAmJgoJCQkJCShhW2kgLSAxXSA9PT0gYltqIC0gMl0pICYmCgkJCQkJKGFbaSAtIDJdID09PSBiW2ogLSAxXSkKCQkJCSkgPwoJCQkJTWF0aC5taW4oCgkJCQkJbWF0cml4W2kgLSAxXVtqXSArIDEsCgkJCQkJbWF0cml4W2ldW2ogLSAxXSArIDEsCgkJCQkJbWF0cml4W2kgLSAxXVtqIC0gMV0gKyBjb3N0LAoJCQkJCW1hdHJpeFtpIC0gMl1baiAtIDJdICsgY29zdAoJCQkJKSA6CgkJCQlNYXRoLm1pbigKCQkJCQltYXRyaXhbaSAtIDFdW2pdICsgMSwKCQkJCQltYXRyaXhbaV1baiAtIDFdICsgMSwKCQkJCQltYXRyaXhbaSAtIDFdW2ogLSAxXSArIGNvc3QKCQkJCSk7CgkJCX0KCQl9CgkJcmV0dXJuIG1hdHJpeFthLmxlbmd0aF1bYi5sZW5ndGhdOwoJCT4KCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Primitive */
    let a = _u;
    let b = _v;
    let matrix = [];
    for (let i = 0; i <= a.length; i += 1) {
      matrix[i] = [i];
    }
    for (let i = 1; i <= b.length; i += 1) {
      matrix[0][i] = i;
    }
    for (let i = 1; i <= a.length; i += 1) {
      for (let j = 1; j <= b.length; j += 1) {
        let cost = (a[i - 1] === b[j - 1]) ? 0 : 1;
        matrix[i][j] = (
            (i > 1 && j > 1) &&
            (a[i - 1] === b[j - 2]) &&
            (a[i - 2] === b[j - 1])
          )
          ? Math.min(
            matrix[i - 1][j] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j - 1] + cost,
            matrix[i - 2][j - 2] + cost,
          )
          : Math.min(
            matrix[i - 1][j] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j - 1] + cost,
          );
      }
    }
    return matrix[a.length][b.length];
  }, ["u", "v"]),
], [
  ["diceSorensenCoefficient"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJTXVsdGlzZXQoc2VsZiwgPT0pLmRpY2VTb3JlbnNlbkNvZWZmaWNpZW50KAoJCQlNdWx0aXNldChvcGVyYW5kLCA9PSkKCQkpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _diceSorensenCoefficient_2(
      _Multiset_2(_self, _equalsSignEqualsSign_2),
      _Multiset_2(_operand, _equalsSignEqualsSign_2),
    );
  }, ["self", "operand"]),
], [
  ["editDistance"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYubGV2ZW5zaHRlaW5EaXN0YW5jZShvdGhlcikKCX0=",
  sl.annotateFunction(function (_self, _other) {
    /* Statements */
    return _levenshteinDistance_2(_self, _other);
  }, ["self", "other"]),
], [
  ["euclideanDistance"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCShzZWxmIC0gYUxpc3QpLm5vcm0KCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _norm_1(_hyphenMinus_2(_self, _aList));
  }, ["self", "aList"]),
], [
  ["hammingDistance"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCWxldCBzaXplID0gc2VsZi5zaXplLm1pbihvdGhlci5zaXplKTsKCQlsZXQgY291bnQgPSAoc2VsZi5zaXplIC0gb3RoZXIuc2l6ZSkuYWJzOwoJCTFMLnRvRG8oc2l6ZSkgeyA6aW5kZXggfAoJCQkoc2VsZltpbmRleF0gIT0gb3RoZXJbaW5kZXhdKS5pZlRydWUgewoJCQkJY291bnQgOj0gY291bnQgKyAxTAoJCQl9CgkJfTsKCQljb3VudAoJfQ==",
  sl.annotateFunction(function (_self, _other) {
    /* Statements */
    let _size = _min_2(_size_1(_self), _size_1(_other));
    let _count = _abs_1(_hyphenMinus_2(_size_1(_self), _size_1(_other)));
    _toDo_3(
      1n,
      _size,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _ifTrue_2(
          _exclamationMarkEqualsSign_2(
            _at_2(_self, _index),
            _at_2(_other, _index),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _count = _plusSign_2(_count, 1n);
          }, []),
        );
      }, ["index"]),
    );
    return _count;
  }, ["self", "other"]),
], [
  ["jaccardDissimilarity"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IGsgPSB1LnNpemU7CgkJKHYuc2l6ZSA9IGspLmlmIHsKCQkJbGV0IGEgPSAwTDsKCQkJbGV0IGIgPSAwTDsKCQkJdS53aXRoRG8odikgeyA6aSA6aiB8CgkJCQkoaSAhPSBqKS5pZlRydWUgewoJCQkJCWEgOj0gYSArIDFMCgkJCQl9OwoJCQkJKGkuQm9vbGVhbi5ub3QgJiB7IGouQm9vbGVhbi5ub3QgfSkuaWZUcnVlIHsKCQkJCQliIDo9IGIgKyAxTAoJCQkJfQoJCQl9OwoJCQlhIC8gKGsgLSBiKQoJCX0gewoJCQl1LmVycm9yKCdqYWNjYXJkRGlzc2ltaWxhcml0eTogc2l6ZSBtaXNtYXRjaCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _k = _size_1(_u);
    return _if_3(
      _equalsSign_2(_size_1(_v), _k),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = 0n;
        let _b = 0n;
        _withDo_3(
          _u,
          _v,
          sl.annotateFunction(function (_i, _j) {
            /* Statements */
            _ifTrue_2(
              _exclamationMarkEqualsSign_2(_i, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _a = _plusSign_2(_a, 1n);
              }, []),
            );
            return _ifTrue_2(
              _ampersand_2(
                _not_1(_Boolean_1(_i)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _not_1(_Boolean_1(_j));
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _b = _plusSign_2(_b, 1n);
              }, []),
            );
          }, ["i", "j"]),
        );
        return _solidus_2(_a, _hyphenMinus_2(_k, _b));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_u, "jaccardDissimilarity: size mismatch");
      }, []),
    );
  }, ["u", "v"]),
], [
  ["leeDistance"],
  ["x", "y", "q"],
  "eyA6eCA6eSA6cSB8CgkJbGV0IG4gPSB4LnNpemU7CgkJMUwudG8obikuc3VtIHsgOmkgfAoJCQlsZXQgeiA9ICh4W2ldIC0geVtpXSkuYWJzOwoJCQltaW4oeiwgcSAtIHopCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _y, _q) {
    /* Statements */
    let _n = _size_1(_x);
    return _sum_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _z = _abs_1(_hyphenMinus_2(_at_2(_x, _i), _at_2(_y, _i)));
        return _min_2(_z, _hyphenMinus_2(_q, _z));
      }, ["i"]),
    );
  }, ["x", "y", "q"]),
], [
  ["levenshteinDistance"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYubGV2ZW5zaHRlaW5EaXN0YW5jZShvdGhlciwgaXNFcXVhbC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _other) {
    /* Statements */
    return _levenshteinDistance_3(_self, _other, _isEqual_2);
  }, ["self", "other"]),
], [
  ["levenshteinDistance"],
  ["self", "other", "equalityFunction/2"],
  "eyA6c2VsZiA6b3RoZXIgOmVxdWFsaXR5RnVuY3Rpb24vMiB8CgkJKAoJCQlzZWxmLmlzRW1wdHkgfCB7CgkJCQlvdGhlci5pc0VtcHR5CgkJCX0KCQkpLmlmIHsKCQkJc2VsZi5zaXplCgkJfSB7CgkJCWxldCBtYXRyaXggPSAob3RoZXIuc2l6ZSArIDFMKS5pb3RhKDBMLCAxTCk7CgkJCTFMLnRvRG8oc2VsZi5zaXplKSB7IDp4SW5kZXggfAoJCQkJbGV0IGNvcm5lciA9IHhJbmRleCAtIDFMOwoJCQkJbWF0cml4WzFMXSA6PSB4SW5kZXggLSAxTDsKCQkJCTFMLnRvRG8ob3RoZXIuc2l6ZSkgeyA6eUluZGV4IHwKCQkJCQlsZXQgdXBwZXIgPSBtYXRyaXhbeUluZGV4ICsgMUxdOwoJCQkJCW1hdHJpeFt5SW5kZXggKyAxTF0gOj0gZXF1YWxpdHlGdW5jdGlvbihzZWxmW3hJbmRleF0sIG90aGVyW3lJbmRleF0pLmlmIHsKCQkJCQkJY29ybmVyCgkJCQkJfSB7CgkJCQkJCVt1cHBlciwgY29ybmVyLCBtYXRyaXhbeUluZGV4XV0ubWluICsgMUwKCQkJCQl9OwoJCQkJCWNvcm5lciA6PSB1cHBlcgoJCQkJfQoJCQl9OwoJCQltYXRyaXhbb3RoZXIuc2l6ZSArIDFMXQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _other, _equalityFunction_2) {
    sl.splArityCheck(
      _equalityFunction_2,
      2,
      "Function definition: _self, _other, _equalityFunction_2",
    ); /* Statements */
    return _if_3(
      _verticalLine_2(
        _isEmpty_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _isEmpty_1(_other);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _matrix = _iota_3(_plusSign_2(_size_1(_other), 1n), 0n, 1n);
        _toDo_3(
          1n,
          _size_1(_self),
          sl.annotateFunction(function (_xIndex) {
            /* Statements */
            let _corner = _hyphenMinus_2(_xIndex, 1n);
            _putInPlace_3(_matrix, 1n, _hyphenMinus_2(_xIndex, 1n));
            return _toDo_3(
              1n,
              _size_1(_other),
              sl.annotateFunction(function (_yIndex) {
                /* Statements */
                let _upper = _at_2(_matrix, _plusSign_2(_yIndex, 1n));
                _putInPlace_3(
                  _matrix,
                  _plusSign_2(_yIndex, 1n),
                  _if_3(
                    _equalityFunction_2(
                      _at_2(_self, _xIndex),
                      _at_2(_other, _yIndex),
                    ),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _corner;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _plusSign_2(
                        _min_1([_upper, _corner, _at_2(_matrix, _yIndex)]),
                        1n,
                      );
                    }, []),
                  ),
                );
                return _corner = _upper;
              }, ["yIndex"]),
            );
          }, ["xIndex"]),
        );
        return _at_2(_matrix, _plusSign_2(_size_1(_other), 1n));
      }, []),
    );
  }, ["self", "other", "equalityFunction/2"]),
], [
  ["manhattanDistance"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCShzZWxmIC0gYUxpc3QpLmFicy5zdW0KCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _sum_1(_abs_1(_hyphenMinus_2(_self, _aList)));
  }, ["self", "aList"]),
], [
  ["matchingDissimilarity"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJKHUuc2l6ZSA9IHYuc2l6ZSkuaWYgewoJCQl1LndpdGhDb2xsZWN0KHYsIGlzRXF1YWwvMikub2NjdXJyZW5jZXNPZihmYWxzZSkgLyB1LnNpemUKCQl9IHsKCQkJW3UsIHZdLmVycm9yKCdtYXRjaGluZ0Rpc3NpbWlsYXJpdHk6IGludmFsaWQgaW5wdXQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_u), _size_1(_v)),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _occurrencesOf_2(_withCollect_3(_u, _v, _isEqual_2), false),
          _size_1(_u),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_u, _v], "matchingDissimilarity: invalid input");
      }, []),
    );
  }, ["u", "v"]),
], [
  ["normalizedSquaredEuclideanDistance"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IHV1ID0gKHUgLSB1Lm1lYW4pOwoJCWxldCB2diA9ICh2IC0gdi5tZWFuKTsKCQkwLjUgKiAodXUgLSB2dikubm9ybS5zcXVhcmUgLyAodXUubm9ybS5zcXVhcmUgKyB2di5ub3JtLnNxdWFyZSkKCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _uu = _hyphenMinus_2(_u, _mean_1(_u));
    let _vv = _hyphenMinus_2(_v, _mean_1(_v));
    return _solidus_2(
      _asterisk_2(0.5, _square_1(_norm_1(_hyphenMinus_2(_uu, _vv)))),
      _plusSign_2(_square_1(_norm_1(_uu)), _square_1(_norm_1(_vv))),
    );
  }, ["u", "v"]),
], [
  ["squaredEuclideanDistance"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCShzZWxmIC0gYUxpc3QpLm5vcm0uc3F1YXJlCgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _square_1(_norm_1(_hyphenMinus_2(_self, _aList)));
  }, ["self", "aList"]),
]]);
_declareMethodList_3(["@Number"], "DistanceFunctions", [[
  ["binaryDistance"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgIT0gb3BlcmFuZCkuYm9vbGUKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _boole_1(_exclamationMarkEqualsSign_2(_self, _operand));
  }, ["self", "operand"]),
], [
  ["euclideanDistance"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKGFOdW1iZXIgLSBzZWxmKS5hYnMKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _abs_1(_hyphenMinus_2(_aNumber, _self));
  }, ["self", "aNumber"]),
], [
  ["minkowskiDistance"],
  ["p", "u", "v"],
  "eyA6cCA6dSA6diB8CgkJKCh1IC0gdikuYWJzIF4gcCkuc3VtIF4gKDEuMCAvIHApCgl9",
  sl.annotateFunction(function (_p, _u, _v) {
    /* Statements */
    return _circumflexAccent_2(
      _sum_1(_circumflexAccent_2(_abs_1(_hyphenMinus_2(_u, _v)), _p)),
      _solidus_2(1.0, _p),
    );
  }, ["p", "u", "v"]),
], [
  ["minkowskiDistance"],
  ["p"],
  "eyA6cCB8CgkJeyA6dSA6diB8CgkJCSgodSAtIHYpLmFicyBeIHApLnN1bSBeICgxLjAgLyBwKQoJCX0KCX0=",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      return _circumflexAccent_2(
        _sum_1(_circumflexAccent_2(_abs_1(_hyphenMinus_2(_u, _v)), _p)),
        _solidus_2(1.0, _p),
      );
    }, ["u", "v"]);
  }, ["p"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "DistanceFunctions", [[
  ["hammingDistance"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJcC5iaXRYb3IocSkuaGFtbWluZ1dlaWdodAoJfQ==",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    return _hammingWeight_1(_bitXor_2(_p, _q));
  }, ["p", "q"]),
]]);
_declareMethodList_3(["Multiset"], "DistanceFunctions", [[
  ["diceSorensenCoefficient"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKDIgKiAoc2VsZi5pbnRlcnNlY3Rpb24ob3BlcmFuZCkuc2l6ZSkpIC8gKHNlbGYuc2l6ZSArIG9wZXJhbmQuc2l6ZSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _solidus_2(
      _asterisk_2(2n, _size_1(_intersection_2(_self, _operand))),
      _plusSign_2(_size_1(_self), _size_1(_operand)),
    );
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["String"], "DistanceFunctions", [[
  ["damerauLevenshteinDistance"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jaGFyYWN0ZXJzLmRhbWVyYXVMZXZlbnNodGVpbkRpc3RhbmNlKGFTdHJpbmcuY2hhcmFjdGVycykKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _damerauLevenshteinDistance_2(
      _characters_1(_self),
      _characters_1(_aString),
    );
  }, ["self", "aString"]),
], [
  ["editDistance"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jaGFyYWN0ZXJzLmVkaXREaXN0YW5jZShhU3RyaW5nLmNoYXJhY3RlcnMpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _editDistance_2(_characters_1(_self), _characters_1(_aString));
  }, ["self", "aString"]),
], [
  ["hammingDistance"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jaGFyYWN0ZXJzLmhhbW1pbmdEaXN0YW5jZShhU3RyaW5nLmNoYXJhY3RlcnMpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _hammingDistance_2(_characters_1(_self), _characters_1(_aString));
  }, ["self", "aString"]),
], [
  ["jaroDistance"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBzID0gX3NlbGY7CgkJY29uc3QgdCA9IF9hU3RyaW5nOwoJCWNvbnN0IHNMZW5ndGggPSBzLmxlbmd0aDsKCQljb25zdCB0TGVuZ3RoID0gdC5sZW5ndGg7CgkJaWYgKHNMZW5ndGggPT09IDAgJiYgdExlbmd0aCA9PT0gMCkgewoJCQlyZXR1cm4gMTsKCQl9CgkJY29uc3QgbWF0Y2hEaXN0YW5jZSA9IE1hdGguZmxvb3IoTWF0aC5tYXgoc0xlbmd0aCwgdExlbmd0aCkgLyAyKSAtIDE7CgkJY29uc3Qgc01hdGNoZXMgPSBuZXcgQXJyYXkoc0xlbmd0aCkuZmlsbChmYWxzZSk7CgkJY29uc3QgdE1hdGNoZXMgPSBuZXcgQXJyYXkodExlbmd0aCkuZmlsbChmYWxzZSk7CgkJbGV0IG1hdGNoZXMgPSAwOwoJCWxldCB0cmFuc3Bvc2l0aW9ucyA9IDA7CgkJZm9yIChsZXQgaSA9IDA7IGkgPCBzTGVuZ3RoOyBpKyspIHsKCQkJY29uc3Qgc3RhcnQgPSBNYXRoLm1heCgwLCBpIC0gbWF0Y2hEaXN0YW5jZSk7CgkJCWNvbnN0IGVuZCA9IE1hdGgubWluKGkgKyBtYXRjaERpc3RhbmNlICsgMSwgdExlbmd0aCk7CgkJCWZvciAobGV0IGogPSBzdGFydDsgaiA8IGVuZDsgaisrKSB7CgkJCQlpZiAodE1hdGNoZXNbal0pIHsKCQkJCQljb250aW51ZTsKCQkJCX0KCQkJCWlmIChzW2ldICE9PSB0W2pdKSB7CgkJCQkJY29udGludWU7CgkJCQl9CgkJCQlzTWF0Y2hlc1tpXSA9IHRydWU7CgkJCQl0TWF0Y2hlc1tqXSA9IHRydWU7CgkJCQltYXRjaGVzKys7CgkJCQlicmVhazsKCQkJfQoJCX0KCQlpZiAobWF0Y2hlcyA9PT0gMCkgewoJCQlyZXR1cm4gMDsKCQl9CgkJbGV0IGsgPSAwOwoJCWZvciAobGV0IGkgPSAwOyBpIDwgc0xlbmd0aDsgaSsrKSB7CgkJCWlmICghc01hdGNoZXNbaV0pIHsKCQkJCWNvbnRpbnVlOwoJCQl9CgkJCXdoaWxlICghdE1hdGNoZXNba10pIHsKCQkJCWsrKzsKCQkJfQoJCQlpZiAoc1tpXSAhPT0gdFtrXSkgewoJCQkJdHJhbnNwb3NpdGlvbnMrKzsKCQkJfQoJCQlrKys7CgkJfQoJCXRyYW5zcG9zaXRpb25zID0gdHJhbnNwb3NpdGlvbnMgLyAyOwoJCXJldHVybiAoCgkJCShtYXRjaGVzIC8gc0xlbmd0aCkgKwoJCQkobWF0Y2hlcyAvIHRMZW5ndGgpICsKCQkJKChtYXRjaGVzIC0gdHJhbnNwb3NpdGlvbnMpIC8gbWF0Y2hlcykKCQkpIC8gMzsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    const s = _self;
    const t = _aString;
    const sLength = s.length;
    const tLength = t.length;
    if (sLength === 0 && tLength === 0) {
      return 1;
    }
    const matchDistance = Math.floor(Math.max(sLength, tLength) / 2) - 1;
    const sMatches = new Array(sLength).fill(false);
    const tMatches = new Array(tLength).fill(false);
    let matches = 0;
    let transpositions = 0;
    for (let i = 0; i < sLength; i++) {
      const start = Math.max(0, i - matchDistance);
      const end = Math.min(i + matchDistance + 1, tLength);
      for (let j = start; j < end; j++) {
        if (tMatches[j]) {
          continue;
        }
        if (s[i] !== t[j]) {
          continue;
        }
        sMatches[i] = true;
        tMatches[j] = true;
        matches++;
        break;
      }
    }
    if (matches === 0) {
      return 0;
    }
    let k = 0;
    for (let i = 0; i < sLength; i++) {
      if (!sMatches[i]) {
        continue;
      }
      while (!tMatches[k]) {
        k++;
      }
      if (s[i] !== t[k]) {
        transpositions++;
      }
      k++;
    }
    transpositions = transpositions / 2;
    return (
      (matches / sLength) +
      (matches / tLength) +
      ((matches - transpositions) / matches)
    ) / 3;
  }, ["self", "aString"]),
], [
  ["jaroWinklerSimilarity"],
  ["s", "t", "p"],
  "eyA6cyA6dCA6cCB8CgkJbGV0IGogPSBqYXJvRGlzdGFuY2UocywgdCk7CgkJbGV0IGsgPSBzLnNpemUubWluKHQuc2l6ZSkubWluKDQpOwoJCWxldCBsID0gMDsKCQkxLnRvRG8oaykgeyA6aSB8CgkJCShzW2ldID0gdFtpXSkuaWZUcnVlIHsKCQkJCWwgOj0gbCArIDEKCQkJfQoJCX07CgkJMSAtIChqICsgKGwgKiBwICogKDEgLSBqKSkpCgl9",
  sl.annotateFunction(function (_s, _t, _p) {
    /* Statements */
    let _j = _jaroDistance_2(_s, _t);
    let _k = _min_2(_min_2(_size_1(_s), _size_1(_t)), 4n);
    let _l = 0n;
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_at_2(_s, _i), _at_2(_t, _i)),
          sl.annotateFunction(function () {
            /* Statements */
            return _l = _plusSign_2(_l, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return _hyphenMinus_2(
      1n,
      _plusSign_2(_j, _asterisk_2(_asterisk_2(_l, _p), _hyphenMinus_2(1n, _j))),
    );
  }, ["s", "t", "p"]),
], [
  ["levenshteinDistance"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jaGFyYWN0ZXJzLmxldmVuc2h0ZWluRGlzdGFuY2UoYVN0cmluZy5jaGFyYWN0ZXJzKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _levenshteinDistance_2(
      _characters_1(_self),
      _characters_1(_aString),
    );
  }, ["self", "aString"]),
]]);
_declareMethodList_3(["@Collection"], "DistanceFunctions", [[
  ["nearest"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYubmVhcmVzdEJ5KGFuT2JqZWN0LCBldWNsaWRlYW5EaXN0YW5jZS8yKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _nearestBy_3(_self, _anObject, _euclideanDistance_2);
  }, ["self", "anObject"]),
], [
  ["nearest"],
  ["self", "anObject", "anInteger"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFuSW50ZWdlciB8CgkJbGV0IGRpc3RhbmNlTGlzdCA9IHNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZXVjbGlkZWFuRGlzdGFuY2UoZWFjaCwgYW5PYmplY3QpCgkJfTsKCQlsZXQgaW5kZXhMaXN0ID0gZGlzdGFuY2VMaXN0Lm9yZGVyaW5nLmZpcnN0KGFuSW50ZWdlcik7CgkJc2VsZi5hdEFsbChpbmRleExpc3QpCgl9",
  sl.annotateFunction(function (_self, _anObject, _anInteger) {
    /* Statements */
    let _distanceList = _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _euclideanDistance_2(_each, _anObject);
      }, ["each"]),
    );
    let _indexList = _first_2(_ordering_1(_distanceList), _anInteger);
    return _atAll_2(_self, _indexList);
  }, ["self", "anObject", "anInteger"]),
], [
  ["nearestBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlsZXQgZGlzdGFuY2VMaXN0ID0gc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCwgYW5PYmplY3QpCgkJfTsKCQlsZXQgbGVhc3REaXN0YW5jZSA9IGRpc3RhbmNlTGlzdC5taW47CgkJc2VsZi5zZWxlY3QgeyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoLCBhbk9iamVjdCkgPSBsZWFzdERpc3RhbmNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    let _distanceList = _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_each, _anObject);
      }, ["each"]),
    );
    let _leastDistance = _min_1(_distanceList);
    return _select_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_aFunction_2(_each, _anObject), _leastDistance);
      }, ["each"]),
    );
  }, ["self", "anObject", "aFunction/2"]),
]]);
_declareMethodList_3(["List"], "DistanceFunctions", [[
  ["directedHausdorffMetric"],
  ["u", "v", "f/2"],
  "eyA6dSA6diA6Zi8yIHwKCQlsZXQgY01heCAgPSAwOwoJCWxldCBhID0gbmlsOwoJCWxldCBiID0gbmlsOwoJCXUud2l0aEluZGV4RG8geyA6eCA6aSB8CgkJCWxldCBjTWluID0gSW5maW5pdHk7CgkJCWxldCBrID0gbmlsOwoJCQl2LndpdGhJbmRleERvIHsgOnkgOmogfAoJCQkJbGV0IGQgPSBmKHgsIHkpOwoJCQkJKGQgPCBjTWluKS5pZlRydWUgewoJCQkJCWNNaW4gOj0gZDsKCQkJCQlrIDo9IGoKCQkJCX0KCQkJfTsKCQkJKGNNaW4gPiBjTWF4KS5pZlRydWUgewoJCQkJY01heCA6PSBjTWluOwoJCQkJYSA6PSBpOwoJCQkJYiA6PSBrCgkJCX0KCQl9OwoJCVtjTWF4LCBhLCBiXQoJfQ==",
  sl.annotateFunction(function (_u, _v, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _u, _v, _f_2",
    ); /* Statements */
    let _cMax = 0n;
    let _a = null;
    let _b = null;
    _withIndexDo_2(
      _u,
      sl.annotateFunction(function (_x, _i) {
        /* Statements */
        let _cMin = Infinity;
        let _k = null;
        _withIndexDo_2(
          _v,
          sl.annotateFunction(function (_y, _j) {
            /* Statements */
            let _d = _f_2(_x, _y);
            return _ifTrue_2(
              _lessThanSign_2(_d, _cMin),
              sl.annotateFunction(function () {
                /* Statements */
                _cMin = _d;
                return _k = _j;
              }, []),
            );
          }, ["y", "j"]),
        );
        return _ifTrue_2(
          _greaterThanSign_2(_cMin, _cMax),
          sl.annotateFunction(function () {
            /* Statements */
            _cMax = _cMin;
            _a = _i;
            return _b = _k;
          }, []),
        );
      }, ["x", "i"]),
    );
    return [_cMax, _a, _b];
  }, ["u", "v", "f/2"]),
], [
  ["directedHausdorffMetric"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJZGlyZWN0ZWRIYXVzZG9yZmZNZXRyaWModSwgdiwgZXVjbGlkZWFuRGlzdGFuY2UvMikKCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _directedHausdorffMetric_3(_u, _v, _euclideanDistance_2);
  }, ["u", "v"]),
], [
  ["hausdorffDistance"],
  ["u", "v", "f/2"],
  "eyA6dSA6diA6Zi8yIHwKCQloYXVzZG9yZmZNZXRyaWModSwgdiwgZi8yKS5hdCgxKQoJfQ==",
  sl.annotateFunction(function (_u, _v, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _u, _v, _f_2",
    ); /* Statements */
    return _at_2(_hausdorffMetric_3(_u, _v, _f_2), 1n);
  }, ["u", "v", "f/2"]),
], [
  ["hausdorffDistance"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJaGF1c2RvcmZmTWV0cmljKHUsIHYpLmF0KDEpCgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _at_2(_hausdorffMetric_2(_u, _v), 1n);
  }, ["u", "v"]),
], [
  ["hausdorffMetric"],
  ["u", "v", "f/2"],
  "eyA6dSA6diA6Zi8yIHwKCQlsZXQgYSA9IGRpcmVjdGVkSGF1c2RvcmZmTWV0cmljKHUsIHYsIGYvMik7CgkJbGV0IGIgPSBkaXJlY3RlZEhhdXNkb3JmZk1ldHJpYyh2LCB1LCBmLzIpOwoJCShhWzFdID4gYlsxXSkuaWYgeyBhIH0geyBiIH0KCX0=",
  sl.annotateFunction(function (_u, _v, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _u, _v, _f_2",
    ); /* Statements */
    let _a = _directedHausdorffMetric_3(_u, _v, _f_2);
    let _b = _directedHausdorffMetric_3(_v, _u, _f_2);
    return _if_3(
      _greaterThanSign_2(_at_2(_a, 1n), _at_2(_b, 1n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _b;
      }, []),
    );
  }, ["u", "v", "f/2"]),
], [
  ["hausdorffMetric"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJaGF1c2RvcmZmTWV0cmljKHUsIHYsIGV1Y2xpZGVhbkRpc3RhbmNlLzIpCgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _hausdorffMetric_3(_u, _v, _euclideanDistance_2);
  }, ["u", "v"]),
], [
  ["nearestNeighbourAlgorithm"],
  ["self", "initialIndex"],
  "eyA6c2VsZiA6aW5pdGlhbEluZGV4IHwKCQlsZXQgZGlzdGFuY2VNYXRyaXggPSBzZWxmLmRpc3RhbmNlTWF0cml4OwoJCWxldCB2aXNpdGVkID0gTGlzdChzZWxmLnNpemUsIGZhbHNlKTsKCQlsZXQgY3VycmVudEluZGV4ID0gaW5pdGlhbEluZGV4OwoJCWxldCBhbnN3ZXIgPSBbY3VycmVudEluZGV4XTsKCQl2aXNpdGVkW2N1cnJlbnRJbmRleF0gOj0gdHJ1ZTsKCQl7CgkJCXZpc2l0ZWQuYWxsVHJ1ZQoJCX0ud2hpbGVGYWxzZSB7CgkJCWxldCBkaXN0YW5jZUxpc3QgPSBkaXN0YW5jZU1hdHJpeFtjdXJyZW50SW5kZXhdOwoJCQlsZXQgbyA9IGRpc3RhbmNlTGlzdC5vcmRlcmluZzsKCQkJbGV0IGkgPSAxOwoJCQl7CgkJCQl2aXNpdGVkW29baV1dCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWkgOj0gaSArIDEKCQkJfTsKCQkJdmlzaXRlZFtvW2ldXSA6PSB0cnVlOwoJCQlhbnN3ZXIuYWRkIShvW2ldKTsKCQkJY3VycmVudEluZGV4IDo9IG9baV0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _initialIndex) {
    /* Statements */
    let _distanceMatrix = _distanceMatrix_1(_self);
    let _visited = _List_2(_size_1(_self), false);
    let _currentIndex = _initialIndex;
    let _answer = [_currentIndex];
    _putInPlace_3(_visited, _currentIndex, true);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _allTrue_1(_visited);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _distanceList = _at_2(_distanceMatrix, _currentIndex);
        let _o = _ordering_1(_distanceList);
        let _i = 1n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_visited, _at_2(_o, _i));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        _putInPlace_3(_visited, _at_2(_o, _i), true);
        _addInPlace_2(_answer, _at_2(_o, _i));
        return _currentIndex = _at_2(_o, _i);
      }, []),
    );
    return _answer;
  }, ["self", "initialIndex"]),
], [
  ["nearestNeighbourGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGRpc3RhbmNlTWF0cml4ID0gc2VsZi5kaXN0YW5jZU1hdHJpeDsKCQlsZXQgdmVydGV4Q291bnQgPSBzZWxmLnNpemU7CgkJbGV0IHZlcnRleExpc3QgPSBbMSAuLiB2ZXJ0ZXhDb3VudF07CgkJbGV0IGVkZ2VMaXN0ID0gW107CgkJMS50b0RvKHZlcnRleENvdW50KSB7IDppIHwKCQkJbGV0IGRpc3RhbmNlTGlzdCA9IGRpc3RhbmNlTWF0cml4W2ldOwoJCQlsZXQgc29ydGVkRGlzdGFuY2VzID0gZGlzdGFuY2VMaXN0LnNvcnQ7CgkJCWxldCBsZWFzdERpc3RhbmNlID0gc29ydGVkRGlzdGFuY2VzWzJdOwoJCQkxLnRvRG8odmVydGV4Q291bnQpIHsgOmogfAoJCQkJbGV0IGRpc3RhbmNlID0gZGlzdGFuY2VMaXN0W2pdOwoJCQkJKGkgIT0gaiAmIHsgZGlzdGFuY2UgPD0gbGVhc3REaXN0YW5jZSB9KS5pZlRydWUgewoJCQkJCWVkZ2VMaXN0LmFkZElmTm90UHJlc2VudCEoaSAtLT4gaikKCQkJCX0KCQkJfQoJCX07CgkJR3JhcGgodmVydGV4TGlzdCwgZWRnZUxpc3QpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _distanceMatrix = _distanceMatrix_1(_self);
    let _vertexCount = _size_1(_self);
    let _vertexList = _listRange_2(1n, _vertexCount);
    let _edgeList = [];
    _toDo_3(
      1n,
      _vertexCount,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _distanceList = _at_2(_distanceMatrix, _i);
        let _sortedDistances = _sort_1(_distanceList);
        let _leastDistance = _at_2(_sortedDistances, 2n);
        return _toDo_3(
          1n,
          _vertexCount,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _distance = _at_2(_distanceList, _j);
            return _ifTrue_2(
              _ampersand_2(
                _exclamationMarkEqualsSign_2(_i, _j),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSignEqualsSign_2(_distance, _leastDistance);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addIfNotPresentInPlace_2(
                  _edgeList,
                  _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
                );
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_vertexList, _edgeList);
  }, ["self"]),
], [
  ["pairwiseDistances"],
  ["u", "f/2"],
  "eyA6dSA6Zi8yIHwKCQlsZXQgayA9IHUuc2l6ZTsKCQlsZXQgYW5zd2VyID0gW107CgkJMS50b0RvKGspIHsgOmkgfAoJCQkoaSArIDEpLnRvRG8oaykgeyA6aiB8CgkJCQlhbnN3ZXIuYWRkIShmKHVbaV0sIHVbal0pKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_u, _f_2) {
    sl.splArityCheck(_f_2, 2, "Function definition: _u, _f_2"); /* Statements */
    let _k = _size_1(_u);
    let _answer = [];
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          _plusSign_2(_i, 1n),
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _addInPlace_2(_answer, _f_2(_at_2(_u, _i), _at_2(_u, _j)));
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["u", "f/2"]),
], [
  ["pairwiseDistances"],
  ["u"],
  "eyA6dSB8CgkJcGFpcndpc2VEaXN0YW5jZXModSwgZXVjbGlkZWFuRGlzdGFuY2UvMikKCX0=",
  sl.annotateFunction(function (_u) {
    /* Statements */
    return _pairwiseDistances_2(_u, _euclideanDistance_2);
  }, ["u"]),
]]);
_declareMethodList_3(["List"], "DistanceFunctions", [[
  ["correspondancePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGY7CgkJbGV0IG4gPSBhLnNpemU7CgkJbGV0IHkgPSBuIC8gMS5nb2xkZW5SYXRpbzsKCQlsZXQgcCA9IDEudG8obikuY29sbGVjdCB7IDppIHwKCQkJW2JbaV0sIDBdCgkJfTsKCQlsZXQgcSA9IDEudG8obikuY29sbGVjdCB7IDppIHwKCQkJW2FbaV0sIHldCgkJfTsKCQlsZXQgciA9IDEudG8obikuY29sbGVjdCB7IDppIHwKCQkJTGluZShbcFtpXSwgcVtpXV0pCgkJfTsKCQlbCgkJCXAuUG9pbnRDbG91ZCwKCQkJcS5Qb2ludENsb3VkLAoJCQlyCgkJXS5MaW5lRHJhd2luZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_self, 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _n = _size_1(_a);
    let _y = _solidus_2(_n, _goldenRatio_1(1n));
    let _p = _collect_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return [_at_2(_b, _i), 0n];
      }, ["i"]),
    );
    let _q = _collect_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return [_at_2(_a, _i), _y];
      }, ["i"]),
    );
    let _r = _collect_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _Line_1([_at_2(_p, _i), _at_2(_q, _i)]);
      }, ["i"]),
    );
    return _LineDrawing_1([_PointCloud_1(_p), _PointCloud_1(_q), _r]);
  }, ["self"]),
], [
  ["warpingCorrespondence"],
  ["x", "y", "w", "f/2"],
  "eyA6eCA6eSA6dyA6Zi8yIHwKCQlsZXQgZGVyaXZlUGF0aCA9IHsgOnRyYWNlYmFja01hdHJpeCB8CgkJCWxldCBbbiwgbV0gPSB0cmFjZWJhY2tNYXRyaXguc2hhcGU7CgkJCWxldCBpID0gbjsKCQkJbGV0IGogPSBtOwoJCQlsZXQgcGF0aCA9IFtbaSwgal1dOwoJCQl7IGkgPiAxIHwgeyBqID4gMSB9IH0ud2hpbGVUcnVlIHsKCQkJCXRyYWNlYmFja01hdHJpeFtpXVtqXS5jYXNlT2YoWwoJCQkJCTEgLT4gewoJCQkJCQlpIDo9IGkgLSAxOwoJCQkJCQlqIDo9IGogLSAxCgkJCQkJfSwKCQkJCQkyIC0+IHsKCQkJCQkJaSA6PSAoaSAtIDEpCgkJCQkJfSwKCQkJCQkzIC0+IHsKCQkJCQkJaiA6PSBqIC0gMQoJCQkJCX0KCQkJCV0pOwoJCQkJcGF0aC5hZGRMYXN0IShbaSwgal0pCgkJCX07CgkJCXBhdGgKCQl9OwoJCWxldCBbdHJhY2ViYWNrTWF0cml4LCBfXSA9IHdhcnBpbmdNYXRyaWNlcyh4LCB5LCB3LCBmLzIpOwoJCXRyYWNlYmFja01hdHJpeC5kZXJpdmVQYXRoLnRyYW5zcG9zZS5jb2xsZWN0KHJldmVyc2UvMSkKCX0=",
  sl.annotateFunction(function (_x, _y, _w, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _x, _y, _w, _f_2",
    ); /* Statements */
    let _derivePath_1 = sl.annotateFunction(function (_tracebackMatrix) {
      /* Statements */
      let __SplVar2 = _assertIsOfSize_2(_shape_1(_tracebackMatrix), 2n);
      let _n = _at_2(__SplVar2, 1n);
      let _m = _at_2(__SplVar2, 2n);
      let _i = _n;
      let _j = _m;
      let _path = [[_i, _j]];
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _verticalLine_2(
            _greaterThanSign_2(_i, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _greaterThanSign_2(_j, 1n);
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _caseOf_2(_at_2(_at_2(_tracebackMatrix, _i), _j), [
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                _i = _hyphenMinus_2(_i, 1n);
                return _j = _hyphenMinus_2(_j, 1n);
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                return _i = _hyphenMinus_2(_i, 1n);
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              3n,
              sl.annotateFunction(function () {
                /* Statements */
                return _j = _hyphenMinus_2(_j, 1n);
              }, []),
            ),
          ]);
          return _addLastInPlace_2(_path, [_i, _j]);
        }, []),
      );
      return _path;
    }, ["tracebackMatrix"]);
    sl.splArityCheck(_derivePath_1, 1, "Initializer: _derivePath_1");
    let __SplVar3 = _assertIsOfSize_2(_warpingMatrices_4(_x, _y, _w, _f_2), 2n);
    let _tracebackMatrix = _at_2(__SplVar3, 1n);
    let __SplUnused7 = _at_2(__SplVar3, 2n);
    return _collect_2(
      _transpose_1(_derivePath_1(_tracebackMatrix)),
      _reverse_1,
    );
  }, ["x", "y", "w", "f/2"]),
], [
  ["warpingCorrespondence"],
  ["x", "y", "w"],
  "eyA6eCA6eSA6dyB8CgkJd2FycGluZ0NvcnJlc3BvbmRlbmNlKHgsIHksIHcsIGV1Y2xpZGVhbkRpc3RhbmNlLzIpCgl9",
  sl.annotateFunction(function (_x, _y, _w) {
    /* Statements */
    return _warpingCorrespondence_4(_x, _y, _w, _euclideanDistance_2);
  }, ["x", "y", "w"]),
], [
  ["warpingCorrespondence"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJd2FycGluZ0NvcnJlc3BvbmRlbmNlKHgsIHksIEluZmluaXR5LCBldWNsaWRlYW5EaXN0YW5jZS8yKQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _warpingCorrespondence_4(_x, _y, Infinity, _euclideanDistance_2);
  }, ["x", "y"]),
], [
  ["warpingDistance"],
  ["x", "y", "w", "f/2"],
  "eyA6eCA6eSA6dyA6Zi8yIHwKCQlsZXQgaSA9IHguc2l6ZTsKCQlsZXQgaiA9IHkuc2l6ZTsKCQlsZXQgW18sIGNvc3RNYXRyaXhdID0gd2FycGluZ01hdHJpY2VzKHgsIHksIHcsIGYvMik7CgkJY29zdE1hdHJpeFtpXVtqXQoJfQ==",
  sl.annotateFunction(function (_x, _y, _w, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _x, _y, _w, _f_2",
    ); /* Statements */
    let _i = _size_1(_x);
    let _j = _size_1(_y);
    let __SplVar4 = _assertIsOfSize_2(_warpingMatrices_4(_x, _y, _w, _f_2), 2n);
    let __SplUnused8 = _at_2(__SplVar4, 1n);
    let _costMatrix = _at_2(__SplVar4, 2n);
    return _at_2(_at_2(_costMatrix, _i), _j);
  }, ["x", "y", "w", "f/2"]),
], [
  ["warpingDistance"],
  ["x", "y", "w"],
  "eyA6eCA6eSA6dyB8CgkJd2FycGluZ0Rpc3RhbmNlKHgsIHksIHcsIGV1Y2xpZGVhbkRpc3RhbmNlLzIpCgl9",
  sl.annotateFunction(function (_x, _y, _w) {
    /* Statements */
    return _warpingDistance_4(_x, _y, _w, _euclideanDistance_2);
  }, ["x", "y", "w"]),
], [
  ["warpingDistance"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJd2FycGluZ0Rpc3RhbmNlKHgsIHksIEluZmluaXR5LCBldWNsaWRlYW5EaXN0YW5jZS8yKQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _warpingDistance_4(_x, _y, Infinity, _euclideanDistance_2);
  }, ["x", "y"]),
], [
  ["warpingMatrices"],
  ["x", "y", "w", "f/2"],
  "eyA6eCA6eSA6dyA6Zi8yIHwKCQlsZXQgbiA9IHguc2l6ZTsKCQlsZXQgbSA9IHkuc2l6ZTsKCQlsZXQgdHJhY2ViYWNrTWF0cml4ID0gWzBdLnJlc2hhcGUoW24sIG1dKTsKCQlsZXQgY29zdE1hdHJpeCA9IFtJbmZpbml0eV0ucmVzaGFwZShbbiArIDEsIG0gKyAxXSk7CgkJY29zdE1hdHJpeFsxXVsxXSA6PSAwOwoJCXcgOj0gdyArIDE7CgkJMi50b0RvKG4gKyAxKSB7IDppIHwKCQkJbGV0IGEgPSBtYXgoMiwgaSAtIHcpOwoJCQlsZXQgYiA9IG1pbihtICsgMSwgaSArIHcpOwoJCQlhLnRvRG8oYikgeyA6aiB8CgkJCQlsZXQgeiA9IGYoeFtpIC0gMV0sIHlbaiAtIDFdKTsKCQkJCWxldCBoID0gWwoJCQkJCWNvc3RNYXRyaXhbaSAtIDFdW2ogLSAxXSwKCQkJCQljb3N0TWF0cml4W2kgLSAxXVtqXSwKCQkJCQljb3N0TWF0cml4W2ldW2ogLSAxXQoJCQkJXTsKCQkJCWxldCBsID0gaC5taW47CgkJCQljb3N0TWF0cml4W2ldW2pdIDo9IHogKyBsOwoJCQkJdHJhY2ViYWNrTWF0cml4W2kgLSAxXVtqIC0gMV0gOj0gaC5pbmRleE9mKGwpCgkJCX0KCQl9OwoJCWNvc3RNYXRyaXgucmVtb3ZlRmlyc3QhOwoJCWNvc3RNYXRyaXguZG8geyA6ZWFjaCB8CgkJCWVhY2gucmVtb3ZlRmlyc3QhCgkJfTsKCQlbdHJhY2ViYWNrTWF0cml4LCBjb3N0TWF0cml4XQoJfQ==",
  sl.annotateFunction(function (_x, _y, _w, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _x, _y, _w, _f_2",
    ); /* Statements */
    let _n = _size_1(_x);
    let _m = _size_1(_y);
    let _tracebackMatrix = _reshape_2([0n], [_n, _m]);
    let _costMatrix = _reshape_2([Infinity], [
      _plusSign_2(_n, 1n),
      _plusSign_2(_m, 1n),
    ]);
    _putInPlace_3(_at_2(_costMatrix, 1n), 1n, 0n);
    _w = _plusSign_2(_w, 1n);
    _toDo_3(
      2n,
      _plusSign_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _a = _max_2(2n, _hyphenMinus_2(_i, _w));
        let _b = _min_2(_plusSign_2(_m, 1n), _plusSign_2(_i, _w));
        return _toDo_3(
          _a,
          _b,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _z = _f_2(
              _at_2(_x, _hyphenMinus_2(_i, 1n)),
              _at_2(_y, _hyphenMinus_2(_j, 1n)),
            );
            let _h = [
              _at_2(
                _at_2(_costMatrix, _hyphenMinus_2(_i, 1n)),
                _hyphenMinus_2(_j, 1n),
              ),
              _at_2(_at_2(_costMatrix, _hyphenMinus_2(_i, 1n)), _j),
              _at_2(_at_2(_costMatrix, _i), _hyphenMinus_2(_j, 1n)),
            ];
            let _l = _min_1(_h);
            _putInPlace_3(_at_2(_costMatrix, _i), _j, _plusSign_2(_z, _l));
            return _putInPlace_3(
              _at_2(_tracebackMatrix, _hyphenMinus_2(_i, 1n)),
              _hyphenMinus_2(_j, 1n),
              _indexOf_2(_h, _l),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    _removeFirstInPlace_1(_costMatrix);
    _do_2(
      _costMatrix,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _removeFirstInPlace_1(_each);
      }, ["each"]),
    );
    return [_tracebackMatrix, _costMatrix];
  }, ["x", "y", "w", "f/2"]),
], [
  ["warpingMatrices"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJd2FycGluZ01hdHJpY2VzKHgsIHksIEluZmluaXR5LCBldWNsaWRlYW5EaXN0YW5jZS8yKQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _warpingMatrices_4(_x, _y, Infinity, _euclideanDistance_2);
  }, ["x", "y"]),
], [
  ["warpingPlot"],
  ["x", "y", "c"],
  "eyA6eCA6eSA6YyB8CgkJbGV0IFthLCBiXSA9IGM7CgkJbGV0IG8gPSAoeS5yYW5nZSAtIHgubWluKSAqIDEuNTsKCQlsZXQgcCA9IFtbMSAuLiB4LnNpemVdLCB4ICsgb10udHJhbnNwb3NlOwoJCWxldCBxID0gW1sxIC4uIHkuc2l6ZV0sIHldLnRyYW5zcG9zZTsKCQlsZXQgciA9IDEudG8oYS5zaXplKS5jb2xsZWN0IHsgOmkgfAoJCQlMaW5lKFtwW2FbaV1dLCBxW2JbaV1dXSkKCQl9OwoJCVsKCQkJKHAgKysgcSkuUG9pbnRDbG91ZCwKCQkJcC5MaW5lLAoJCQlxLkxpbmUsCgkJCXIKCQldLkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_x, _y, _c) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_c, 2n);
    let _a = _at_2(__SplVar5, 1n);
    let _b = _at_2(__SplVar5, 2n);
    let _o = _asterisk_2(_hyphenMinus_2(_range_1(_y), _min_1(_x)), 1.5);
    let _p = _transpose_1([_listRange_2(1n, _size_1(_x)), _plusSign_2(_x, _o)]);
    let _q = _transpose_1([_listRange_2(1n, _size_1(_y)), _y]);
    let _r = _collect_2(
      _to_2(1n, _size_1(_a)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _Line_1([_at_2(_p, _at_2(_a, _i)), _at_2(_q, _at_2(_b, _i))]);
      }, ["i"]),
    );
    return _LineDrawing_1([
      _PointCloud_1(_plusSignPlusSign_2(_p, _q)),
      _Line_1(_p),
      _Line_1(_q),
      _r,
    ]);
  }, ["x", "y", "c"]),
]]);
_declareMethodList_3(["List"], "DistanceFunctions", [[
  ["wagnerFischerAlgorithm"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBhID0gX2E7CgkJY29uc3QgYiA9IF9iOwoJCWNvbnN0IG0gPSBbXTsKCQlmb3IgKGxldCBpID0gMDsgaSA8PSBhLmxlbmd0aDsgaSsrKSB7CgkJCW1baV0gPSBbXTsKCQkJZm9yIChsZXQgaiA9IDA7IGogPD0gYi5sZW5ndGg7IGorKykgewoJCQkJbVtpXVtqXSA9IDA7CgkJCX0KCQl9CgkJZm9yIChsZXQgaSA9IDA7IGkgPD0gYS5sZW5ndGg7IGkrKykgewoJCQltW2ldWzBdID0gaTsKCQl9CgkJZm9yIChsZXQgaiA9IDA7IGogPD0gYi5sZW5ndGg7IGorKykgewoJCQltWzBdW2pdID0gajsKCQl9CgkJZm9yIChsZXQgaSA9IDE7IGkgPD0gYS5sZW5ndGg7IGkrKykgewoJCQlmb3IgKGxldCBqID0gMTsgaiA8PSBiLmxlbmd0aDsgaisrKSB7CgkJCQljb25zdCBpbnNlcnRDb3N0ID0gbVtpXVtqIC0gMV0gKyAxOwoJCQkJY29uc3QgZGVsZXRlQ29zdCA9IG1baSAtIDFdW2pdICsgMTsKCQkJCWNvbnN0IHN1YnN0aXR1dGVDb3N0ID0gKGFbaSAtIDFdID09PSBiW2ogLSAxXSkgPyBtW2kgLSAxXVtqIC0gMV0gOiBtW2kgLSAxXVtqIC0gMV0gKyAxOwoJCQkJbVtpXVtqXSA9IE1hdGgubWluKAoJCQkJCWluc2VydENvc3QsCgkJCQkJZGVsZXRlQ29zdCwKCQkJCQlzdWJzdGl0dXRlQ29zdAoJCQkJKTsKCQkJfQoJCX07CgkJcmV0dXJuIG07CgkJPgoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Primitive */
    const a = _a;
    const b = _b;
    const m = [];
    for (let i = 0; i <= a.length; i++) {
      m[i] = [];
      for (let j = 0; j <= b.length; j++) {
        m[i][j] = 0;
      }
    }
    for (let i = 0; i <= a.length; i++) {
      m[i][0] = i;
    }
    for (let j = 0; j <= b.length; j++) {
      m[0][j] = j;
    }
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const insertCost = m[i][j - 1] + 1;
        const deleteCost = m[i - 1][j] + 1;
        const substituteCost = (a[i - 1] === b[j - 1])
          ? m[i - 1][j - 1]
          : m[i - 1][j - 1] + 1;
        m[i][j] = Math.min(
          insertCost,
          deleteCost,
          substituteCost,
        );
      }
    }
    return m;
  }, ["a", "b"]),
]]);
_declareMethodList_3(["String"], "DistanceFunctions", [[
  ["wagnerFischerAlgorithm"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJYS5jaGFyYWN0ZXJzLndhZ25lckZpc2NoZXJBbGdvcml0aG0oCgkJCWIuY2hhcmFjdGVycwoJCSkKCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _wagnerFischerAlgorithm_2(_characters_1(_a), _characters_1(_b));
  }, ["a", "b"]),
]]);
_declareMethodList_3(["List"], "DistanceFunctions", [[
  ["needlemanWunschAlgorithm"],
  ["a", "b", "c", "o"],
  "eyA6YSA6YiA6YyA6byBGbG9hdFZlY3RvciB8CgkJdW5jaGVja2VkTmVlZGxlbWFuV3Vuc2NoQWxnb3JpdGhtKGEsIGIsIGMsIG8pCgl9",
  sl.annotateFunction(function (_a, _b, _c, _o) {
    /* Statements */
    _o = _FloatVector_1(_o);
    return _uncheckedNeedlemanWunschAlgorithm_4(_a, _b, _c, _o);
  }, ["a", "b", "c", "o"]),
], [
  ["needlemanWunschAlgorithm"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJbmVlZGxlbWFuV3Vuc2NoQWxnb3JpdGhtKGEsIGIsIGMsIFsxLjAsIC0xLjAsIC0xLjBdKQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _needlemanWunschAlgorithm_4(_a, _b, _c, [1.0, -1.0, -1.0]);
  }, ["a", "b", "c"]),
], [
  ["uncheckedNeedlemanWunschAlgorithm"],
  ["a", "b", "c", "o"],
  "eyA6YSA6YiA6YyA6byB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL2dpc3QuZ2l0aHViLmNvbS9zaGlub3V0L2YxOWRhNzcyMGQxMzBmMzkyNWFjICovCgkJY29uc3QgczEgPSBfYTsKCQljb25zdCBzMiA9IF9iOwoJCWNvbnN0IGluc2VydGlvbk1hcmtlciA9IF9jOwoJCWNvbnN0IFVQID0gMTsKCQljb25zdCBMRUZUID0gMjsKCQljb25zdCBVTCA9IDQ7CgkJY29uc3QgUCA9IF9vWzBdOyAvKiBNYXRjaCAqLwoJCWNvbnN0IE0gPSBfb1sxXTsgLyogTWlzbWF0Y2ggKi8KCQljb25zdCBHID0gX29bMl07IC8qIEluc2VydGlvbiBvciBkZWxldGlvbiAoSW5kZWwpICovCgkJY29uc3QgbWF0ID0ge307CgkJY29uc3QgZGlyZWMgPSB7fTsKCQlmb3IobGV0IGk9MDsgaTxzMS5sZW5ndGgrMTsgaSsrKSB7CgkJCW1hdFtpXSA9IHswOjB9OwoJCQlkaXJlY1tpXSA9IHswOltdfTsKCQkJZm9yKGxldCBqPTE7IGo8czIubGVuZ3RoKzE7IGorKykgewoJCQkJbWF0W2ldW2pdID0gKGkgPT0gMCkKCQkJCT8gMAoJCQkJOiAoczFbaS0xXSA9PSBzMltqLTFdKSA/IFAgOiBNCgkJCQlkaXJlY1tpXVtqXSA9IFtdOwoJCQl9CgkJfQoJCWZvcihsZXQgaT0wOyBpPHMxLmxlbmd0aCsxOyBpKyspIHsKCQkJZm9yKGxldCBqPTA7IGo8czIubGVuZ3RoKzE7IGorKykgewoJCQkJY29uc3QgbmV3dmFsID0gKGkgPT0gMCB8fCBqID09IDApID8gRyAqIChpICsgaikgOiBNYXRoLm1heChtYXRbaS0xXVtqXSArIEcsIG1hdFtpLTFdW2otMV0gKyBtYXRbaV1bal0sIG1hdFtpXVtqLTFdICsgRyk7CgkJCQlpZiAoaSA+IDAgJiYgaiA+IDApIHsKCQkJCQlpZiggbmV3dmFsID09IG1hdFtpLTFdW2pdICsgRykgewoJCQkJCQlkaXJlY1tpXVtqXS5wdXNoKFVQKTsKCQkJCQl9CgkJCQkJaWYoIG5ld3ZhbCA9PSBtYXRbaV1bai0xXSArIEcpIHsKCQkJCQkJZGlyZWNbaV1bal0ucHVzaChMRUZUKTsKCQkJCQl9CgkJCQkJaWYoIG5ld3ZhbCA9PSBtYXRbaS0xXVtqLTFdICsgbWF0W2ldW2pdKSB7CgkJCQkJCWRpcmVjW2ldW2pdLnB1c2goVUwpOwoJCQkJCX0KCQkJCX0gZWxzZSB7CgkJCQkJZGlyZWNbaV1bal0ucHVzaCgoaiA9PSAwKSA/IFVQIDogTEVGVCk7CgkJCQl9CgkJCQltYXRbaV1bal0gPSBuZXd2YWw7CgkJCX0KCQl9CgkJY29uc3QgYW5zd2VyID0gW1tdLFtdXTsKCQlsZXQgSSA9IHMxLmxlbmd0aDsKCQlsZXQgSiA9IHMyLmxlbmd0aDsKCQl3aGlsZShJID4gMCB8fCBKID4gMCkgewoJCQljb25zdCBEID0gZGlyZWNbSV1bSl1bMF07CgkJCWlmKEQgPT09IFVQKSB7CgkJCQlJLS07CgkJCQlhbnN3ZXJbMF0ucHVzaChzMVtJXSk7CgkJCQlhbnN3ZXJbMV0ucHVzaChpbnNlcnRpb25NYXJrZXIpOwoJCQl9CgkJCWlmKEQgPT09IExFRlQpIHsKCQkJCUotLTsKCQkJCWFuc3dlclswXS5wdXNoKGluc2VydGlvbk1hcmtlcik7CgkJCQlhbnN3ZXJbMV0ucHVzaChzMltKXSk7CgkJCX0KCQkJaWYoRCA9PT0gVUwpIHsKCQkJCUktLTsKCQkJCUotLTsKCQkJCWFuc3dlclswXS5wdXNoKHMxW0ldKTsKCQkJCWFuc3dlclsxXS5wdXNoKHMyW0pdKTsKCQkJfQoJCX0KCQlyZXR1cm4gYW5zd2VyLm1hcChmdW5jdGlvbih2KSB7CgkJCXJldHVybiB2LnJldmVyc2UoKTsKCQl9KTsKCQk+Cgl9",
  sl.annotateFunction(function (_a, _b, _c, _o) {
    /* Primitive */
    const s1 = _a;
    const s2 = _b;
    const insertionMarker = _c;
    const UP = 1;
    const LEFT = 2;
    const UL = 4;
    const P = _o[0]; /* Match */
    const M = _o[1]; /* Mismatch */
    const G = _o[2]; /* Insertion or deletion (Indel) */
    const mat = {};
    const direc = {};
    for (let i = 0; i < s1.length + 1; i++) {
      mat[i] = { 0: 0 };
      direc[i] = { 0: [] };
      for (let j = 1; j < s2.length + 1; j++) {
        mat[i][j] = (i == 0) ? 0 : (s1[i - 1] == s2[j - 1]) ? P : M;
        direc[i][j] = [];
      }
    }
    for (let i = 0; i < s1.length + 1; i++) {
      for (let j = 0; j < s2.length + 1; j++) {
        const newval = (i == 0 || j == 0) ? G * (i + j) : Math.max(
          mat[i - 1][j] + G,
          mat[i - 1][j - 1] + mat[i][j],
          mat[i][j - 1] + G,
        );
        if (i > 0 && j > 0) {
          if (newval == mat[i - 1][j] + G) {
            direc[i][j].push(UP);
          }
          if (newval == mat[i][j - 1] + G) {
            direc[i][j].push(LEFT);
          }
          if (newval == mat[i - 1][j - 1] + mat[i][j]) {
            direc[i][j].push(UL);
          }
        } else {
          direc[i][j].push((j == 0) ? UP : LEFT);
        }
        mat[i][j] = newval;
      }
    }
    const answer = [[], []];
    let I = s1.length;
    let J = s2.length;
    while (I > 0 || J > 0) {
      const D = direc[I][J][0];
      if (D === UP) {
        I--;
        answer[0].push(s1[I]);
        answer[1].push(insertionMarker);
      }
      if (D === LEFT) {
        J--;
        answer[0].push(insertionMarker);
        answer[1].push(s2[J]);
      }
      if (D === UL) {
        I--;
        J--;
        answer[0].push(s1[I]);
        answer[1].push(s2[J]);
      }
    }
    return answer.map(function (v) {
      return v.reverse();
    });
  }, ["a", "b", "c", "o"]),
]]);
_declareMethodList_3(["String"], "DistanceFunctions", [[
  ["needlemanWunschAlgorithm"],
  ["a", "b", "c", "o"],
  "eyA6YSA6YiA6YyA6byB8CgkJbGV0IHAgPSBhLmNoYXJhY3RlcnM7CgkJbGV0IHEgPSBiLmNoYXJhY3RlcnM7CgkJbmVlZGxlbWFuV3Vuc2NoQWxnb3JpdGhtKHAsIHEsIGMsIG8pLmNvbGxlY3Qoc3RyaW5nSm9pbi8xKQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c, _o) {
    /* Statements */
    let _p = _characters_1(_a);
    let _q = _characters_1(_b);
    return _collect_2(
      _needlemanWunschAlgorithm_4(_p, _q, _c, _o),
      _stringJoin_1,
    );
  }, ["a", "b", "c", "o"]),
], [
  ["needlemanWunschAlgorithm"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJbmVlZGxlbWFuV3Vuc2NoQWxnb3JpdGhtKGEsIGIsIGMsIFsxLCAtMSwgLTFdKQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _needlemanWunschAlgorithm_4(_a, _b, _c, [1n, -1n, -1n]);
  }, ["a", "b", "c"]),
]]);
_declareMethodList_3(["List"], "DistanceFunctions", [[
  ["sequenceAlignment"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IFtjLCBkXSA9IG5lZWRsZW1hbld1bnNjaEFsZ29yaXRobShhLCBiLCBuaWwsIFsxLCAtMSwgLTFdKTsKCQlsZXQgZSA9IGMgPS5lYWNoIGQ7CgkJbGV0IHAgPSBzcGxpdChlLCBpc0VxdWFsLzIpOwoJCWxldCBxID0gcC5jb2xsZWN0KHNpemUvMSk7CgkJbGV0IHIgPSBbMV0gKysgKHEucHJlZml4U3VtICsgMSk7CgkJMS50b0NvbGxlY3QocC5zaXplKSB7IDppIHwKCQkJbGV0IHggPSBwW2ldOwoJCQlsZXQgbiA9IHguc2l6ZTsKCQkJbGV0IHcgPSB4WzFdOwoJCQlsZXQgaiA9IHJbaV07CgkJCWxldCBrID0gaiArIG4gLSAxOwoJCQlsZXQgeSA9IGMuY29weUZyb21UbyhqLCBrKS53aXRob3V0IShuaWwpOwoJCQl3LmlmIHsKCQkJCXkKCQkJfSB7CgkJCQlsZXQgeiA9IGQuY29weUZyb21UbyhqLCBrKS53aXRob3V0IShuaWwpOwoJCQkJW3ksIHpdCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(
      _needlemanWunschAlgorithm_4(_a, _b, null, [1n, -1n, -1n]),
      2n,
    );
    let _c = _at_2(__SplVar6, 1n);
    let _d = _at_2(__SplVar6, 2n);
    let _e = _binaryApply_3(_each_1(_equalsSign_2), _c, _d);
    let _p = _split_2(_e, _isEqual_2);
    let _q = _collect_2(_p, _size_1);
    let _r = _plusSignPlusSign_2([1n], _plusSign_2(_prefixSum_1(_q), 1n));
    return _toCollect_3(
      1n,
      _size_1(_p),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _x = _at_2(_p, _i);
        let _n = _size_1(_x);
        let _w = _at_2(_x, 1n);
        let _j = _at_2(_r, _i);
        let _k = _hyphenMinus_2(_plusSign_2(_j, _n), 1n);
        let _y = _withoutInPlace_2(_copyFromTo_3(_c, _j, _k), null);
        return _if_3(
          _w,
          sl.annotateFunction(function () {
            /* Statements */
            return _y;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = _withoutInPlace_2(_copyFromTo_3(_d, _j, _k), null);
            return [_y, _z];
          }, []),
        );
      }, ["i"]),
    );
  }, ["a", "b"]),
]]);
_declareMethodList_3(["String"], "DistanceFunctions", [[
  ["sequenceAlignment"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJc2VxdWVuY2VBbGlnbm1lbnQoYS5jaGFyYWN0ZXJzLCBiLmNoYXJhY3RlcnMpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guaXNWZWN0b3IuaWYgewoJCQkJZWFjaC5zdHJpbmdKb2luCgkJCX0gewoJCQkJZWFjaC5jb2xsZWN0KHN0cmluZ0pvaW4vMSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _collect_2(
      _sequenceAlignment_2(_characters_1(_a), _characters_1(_b)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _isVector_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _stringJoin_1(_each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _collect_2(_each, _stringJoin_1);
          }, []),
        );
      }, ["each"]),
    );
  }, ["a", "b"]),
]]);
