_declareMethodList_3(["Function"], "OptimizationFunctions", [[
  ["gradientDescentMethod"],
  ["f/1", "x", "alpha", "tolerance"],
  "eyA6Zi8xIDp4IDphbHBoYSA6dG9sZXJhbmNlIHwKCQlsZXQgZ3JhZGllbnRPZiA9IHsgOnAgfAoJCQlsZXQgW3gsIHldID0gcDsKCQkJbGV0IGEgPSAyICogKHggLSAxKSAqICgtMSAqIHkgKiB5KS5leHA7CgkJCWxldCBiID0gNCAqIHggKiAoLTIgKiB4ICogeCkuZXhwICogeSAqICh5ICsgMik7CgkJCWxldCBjID0gLTIgKiAoeCAtIDEpICogKHggLSAxKSAqIHkgKiAoLTEgKiB5ICogeSkuZXhwOwoJCQlsZXQgZCA9ICgtMiAqIHggKiB4KS5leHAgKiAoeSArIDIpOwoJCQlsZXQgZSA9ICgtMiAqIHggKiB4KS5leHAgKiB5OwoJCQlbYSAtIGIsIGMgKyBkICsgZV0KCQl9OwoJCWxldCBuID0geC5zaXplOwoJCWxldCBnMCA9IGYoeCk7CgkJbGV0IGZpID0gZ3JhZGllbnRPZih4KTsKCQlsZXQgZGVsRyA9IDA7CgkJMS50b0RvKG4pIHsgOmkgfAoJCQlkZWxHIDo9IGRlbEcgKyAoZmlbaV0gKiBmaVtpXSkKCQl9OwoJCWRlbEcgOj0gZGVsRy5zcXJ0OwoJCWxldCBiID0gYWxwaGEgLyBkZWxHOwoJCXsgZGVsRyA+IHRvbGVyYW5jZSB9LndoaWxlVHJ1ZSB7CgkJCTEudG9EbyhuKSB7IDppIHwKCQkJCXhbaV0gOj0geFtpXSAtIChiICogZmlbaV0pCgkJCX07CgkJCWZpIDo9IGdyYWRpZW50T2YoeCk7CgkJCWRlbEcgOj0gMDsKCQkJMS50b0RvKG4pIHsgOmkgfAoJCQkJZGVsRyA6PSBkZWxHICsgKGZpW2ldICogZmlbaV0pCgkJCX07CgkJCWRlbEcgOj0gZGVsRy5zcXJ0OwoJCQliIDo9IGFscGhhIC8gZGVsRzsKCQkJbGV0IGcxID0gZih4KTsKCQkJKGcxID4gZzApLmlmIHsKCQkJCWFscGhhIDo9IGFscGhhIC8gMgoJCQl9IHsKCQkJCWcwIDo9IGcxCgkJCX0KCQl9OwoJCXgKCX0=",
  sl.annotateFunction(function (_f_1, _x, _alpha, _tolerance) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _x, _alpha, _tolerance",
    ); /* Statements */
    let _gradientOf_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(_p, 2n);
      let _x = _at_2(__SplVar1, 1n);
      let _y = _at_2(__SplVar1, 2n);
      let _a = _asterisk_2(
        _asterisk_2(2n, _hyphenMinus_2(_x, 1n)),
        _exp_1(_asterisk_2(_asterisk_2(-1n, _y), _y)),
      );
      let _b = _asterisk_2(
        _asterisk_2(
          _asterisk_2(
            _asterisk_2(4n, _x),
            _exp_1(_asterisk_2(_asterisk_2(-2n, _x), _x)),
          ),
          _y,
        ),
        _plusSign_2(_y, 2n),
      );
      let _c = _asterisk_2(
        _asterisk_2(
          _asterisk_2(
            _asterisk_2(-2n, _hyphenMinus_2(_x, 1n)),
            _hyphenMinus_2(_x, 1n),
          ),
          _y,
        ),
        _exp_1(_asterisk_2(_asterisk_2(-1n, _y), _y)),
      );
      let _d = _asterisk_2(
        _exp_1(_asterisk_2(_asterisk_2(-2n, _x), _x)),
        _plusSign_2(_y, 2n),
      );
      let _e = _asterisk_2(_exp_1(_asterisk_2(_asterisk_2(-2n, _x), _x)), _y);
      return [_hyphenMinus_2(_a, _b), _plusSign_2(_plusSign_2(_c, _d), _e)];
    }, ["p"]);
    sl.splArityCheck(_gradientOf_1, 1, "Initializer: _gradientOf_1");
    let _n = _size_1(_x);
    let _g0 = _f_1(_x);
    let _fi = _gradientOf_1(_x);
    let _delG = 0n;
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _delG = _plusSign_2(
          _delG,
          _asterisk_2(_at_2(_fi, _i), _at_2(_fi, _i)),
        );
      }, ["i"]),
    );
    _delG = _sqrt_1(_delG);
    let _b = _solidus_2(_alpha, _delG);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_delG, _tolerance);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _putInPlace_3(
              _x,
              _i,
              _hyphenMinus_2(_at_2(_x, _i), _asterisk_2(_b, _at_2(_fi, _i))),
            );
          }, ["i"]),
        );
        _fi = _gradientOf_1(_x);
        _delG = 0n;
        _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _delG = _plusSign_2(
              _delG,
              _asterisk_2(_at_2(_fi, _i), _at_2(_fi, _i)),
            );
          }, ["i"]),
        );
        _delG = _sqrt_1(_delG);
        _b = _solidus_2(_alpha, _delG);
        let _g1 = _f_1(_x);
        return _if_3(
          _greaterThanSign_2(_g1, _g0),
          sl.annotateFunction(function () {
            /* Statements */
            return _alpha = _solidus_2(_alpha, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _g0 = _g1;
          }, []),
        );
      }, []),
    );
    return _x;
  }, ["f/1", "x", "alpha", "tolerance"]),
], [
  ["nelderMeadMethod"],
  ["f/1", "x0", "parameters"],
  "eyA6Zi8xIDp4MCBGbG9hdFZlY3RvciA6cGFyYW1ldGVycyB8CgkJdW5jaGVja2VkTmVsZGVyTWVhZE1ldGhvZChmLzEsIHgwLCBwYXJhbWV0ZXJzKQoJfQ==",
  sl.annotateFunction(function (_f_1, _x0, _parameters) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _x0, _parameters",
    ); /* Statements */
    _x0 = _FloatVector_1(_x0);
    return _uncheckedNelderMeadMethod_3(_f_1, _x0, _parameters);
  }, ["f/1", "x0", "parameters"]),
], [
  ["nelderMeadMethod"],
  ["f/1", "x0"],
  "eyA6Zi8xIDp4MCB8CgkJbmVsZGVyTWVhZE1ldGhvZChmLzEsIHgwLCBSZWNvcmQoKSkKCX0=",
  sl.annotateFunction(function (_f_1, _x0) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _x0",
    ); /* Statements */
    return _nelderMeadMethod_3(_f_1, _x0, _Record_0());
  }, ["f/1", "x0"]),
], [
  ["uncheckedNelderMeadMethod"],
  ["f/1", "x0", "parameters"],
  "eyA6Zi8xIDp4MCA6cGFyYW1ldGVycyB8CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL2JlbmZyZWQvZm1pbiAqLwoJCTxwcmltaXRpdmU6CgkJY29uc3QgZiA9IF9mXzE7CgkJY29uc3QgeDAgPSBfeDA7CgkJbGV0IHBhcmFtZXRlcnMgPSBfcGFyYW1ldGVycyB8fCB7fTsKCQlmdW5jdGlvbiB3ZWlnaHRlZFN1bShyZXQsIHcxLCB2MSwgdzIsIHYyKSB7CgkJCWZvciAobGV0IGogPSAwOyBqIDwgcmV0Lmxlbmd0aDsgKytqKSB7CgkJCQlyZXRbal0gPSB3MSAqIHYxW2pdICsgdzIgKiB2MltqXTsKCQkJfQoJCX0KCQljb25zdCBtYXhJdGVyYXRpb25zID0gcGFyYW1ldGVycy5tYXhJdGVyYXRpb25zIHx8IHgwLmxlbmd0aCAqIDIwMDsKCQljb25zdCBub25aZXJvRGVsdGEgPSBwYXJhbWV0ZXJzLm5vblplcm9EZWx0YSB8fCAxLjA1OwoJCWNvbnN0IHplcm9EZWx0YSA9IHBhcmFtZXRlcnMuemVyb0RlbHRhIHx8IDAuMDAxOwoJCWNvbnN0IG1pbkVycm9yRGVsdGEgPSBwYXJhbWV0ZXJzLm1pbkVycm9yRGVsdGEgfHwgMWUtNjsKCQljb25zdCBtaW5Ub2xlcmFuY2UgPSBwYXJhbWV0ZXJzLm1pblRvbGVyYW5jZSB8fCAxZS01OwoJCWNvbnN0IHJobyA9IHBhcmFtZXRlcnMucmhvICE9PSB1bmRlZmluZWQgPyBwYXJhbWV0ZXJzLnJobyA6IDE7CgkJY29uc3QgY2hpID0gcGFyYW1ldGVycy5jaGkgIT09IHVuZGVmaW5lZCA/IHBhcmFtZXRlcnMuY2hpIDogMjsKCQljb25zdCBwc2kgPSBwYXJhbWV0ZXJzLnBzaSAhPT0gdW5kZWZpbmVkID8gcGFyYW1ldGVycy5wc2kgOiAtMC41OwoJCWNvbnN0IHNpZ21hID0gcGFyYW1ldGVycy5zaWdtYSAhPT0gdW5kZWZpbmVkID8gcGFyYW1ldGVycy5zaWdtYSA6IDAuNTsKCQlsZXQgbWF4RGlmZjsKCQljb25zdCBOID0geDAubGVuZ3RoOwoJCWNvbnN0IHNpbXBsZXggPSBuZXcgQXJyYXkoTiArIDEpOwoJCXNpbXBsZXhbMF0gPSB4MDsKCQlzaW1wbGV4WzBdLmZ4ID0gZih4MCk7CgkJc2ltcGxleFswXS5pZCA9IDA7CgkJZm9yIChsZXQgaSA9IDA7IGkgPCBOOyArK2kpIHsKCQkJY29uc3QgcG9pbnQgPSB4MC5zbGljZSgpOwoJCQlwb2ludFtpXSA9IHBvaW50W2ldID8gcG9pbnRbaV0gKiBub25aZXJvRGVsdGEgOiB6ZXJvRGVsdGE7CgkJCXNpbXBsZXhbaSArIDFdID0gcG9pbnQ7CgkJCXNpbXBsZXhbaSArIDFdLmZ4ID0gZihwb2ludCk7CgkJCXNpbXBsZXhbaSArIDFdLmlkID0gaSArIDE7CgkJfQoJCWZ1bmN0aW9uIHVwZGF0ZVNpbXBsZXgodmFsdWUpIHsKCQkJZm9yIChsZXQgaSA9IDA7IGkgPCB2YWx1ZS5sZW5ndGg7IGkrKykgewoJCQkJc2ltcGxleFtOXVtpXSA9IHZhbHVlW2ldOwoJCQl9CgkJCXNpbXBsZXhbTl0uZnggPSB2YWx1ZS5meDsKCQl9CgkJY29uc3Qgc29ydE9yZGVyID0gKGEsIGIpID0+IGEuZnggLSBiLmZ4OwoJCWNvbnN0IGNlbnRyb2lkID0geDAuc2xpY2UoKTsKCQljb25zdCByZWZsZWN0ZWQgPSB4MC5zbGljZSgpOwoJCWNvbnN0IGNvbnRyYWN0ZWQgPSB4MC5zbGljZSgpOwoJCWNvbnN0IGV4cGFuZGVkID0geDAuc2xpY2UoKTsKCQlmb3IgKGxldCBpdGVyYXRpb24gPSAwOyBpdGVyYXRpb24gPCBtYXhJdGVyYXRpb25zOyArK2l0ZXJhdGlvbikgewoJCQlzaW1wbGV4LnNvcnQoc29ydE9yZGVyKTsKCQkJaWYgKHBhcmFtZXRlcnMuaGlzdG9yeSkgewoJCQkJY29uc3Qgc29ydGVkU2ltcGxleCA9IHNpbXBsZXgubWFwKCh4KSA9PiB7CgkJCQkJY29uc3Qgc3RhdGUgPSB4LnNsaWNlKCk7CgkJCQkJc3RhdGUuZnggPSB4LmZ4OwoJCQkJCXN0YXRlLmlkID0geC5pZDsKCQkJCQlyZXR1cm4gc3RhdGU7CgkJCQl9KTsKCQkJCXNvcnRlZFNpbXBsZXguc29ydCgoYSwgYikgPT4gYS5pZCAtIGIuaWQpOwoJCQkJcGFyYW1ldGVycy5oaXN0b3J5LnB1c2goewoJCQkJCXg6IHNpbXBsZXhbMF0uc2xpY2UoKSwKCQkJCQlmeDogc2ltcGxleFswXS5meCwKCQkJCQlzaW1wbGV4OiBzb3J0ZWRTaW1wbGV4LAoJCQkJfSk7CgkJCX0KCQkJbWF4RGlmZiA9IDA7CgkJCWZvciAobGV0IGkgPSAwOyBpIDwgTjsgKytpKSB7CgkJCQltYXhEaWZmID0gTWF0aC5tYXgobWF4RGlmZiwgTWF0aC5hYnMoc2ltcGxleFswXVtpXSAtIHNpbXBsZXhbMV1baV0pKTsKCQkJfQoJCQlpZiAoTWF0aC5hYnMoc2ltcGxleFswXS5meCAtIHNpbXBsZXhbTl0uZngpIDwgbWluRXJyb3JEZWx0YSAmJiBtYXhEaWZmIDwgbWluVG9sZXJhbmNlKSB7CgkJCQlicmVhazsKCQkJfQoJCQlmb3IgKGxldCBpID0gMDsgaSA8IE47ICsraSkgewoJCQkJY2VudHJvaWRbaV0gPSAwOwoJCQkJZm9yIChsZXQgaiA9IDA7IGogPCBOOyArK2opIHsKCQkJCQljZW50cm9pZFtpXSArPSBzaW1wbGV4W2pdW2ldOwoJCQkJfQoJCQkJY2VudHJvaWRbaV0gLz0gTjsKCQkJfQoJCQljb25zdCB3b3JzdCA9IHNpbXBsZXhbTl07CgkJCXdlaWdodGVkU3VtKHJlZmxlY3RlZCwgMSArIHJobywgY2VudHJvaWQsIC1yaG8sIHdvcnN0KTsKCQkJcmVmbGVjdGVkLmZ4ID0gZihyZWZsZWN0ZWQpOwoJCQlpZiAocmVmbGVjdGVkLmZ4IDwgc2ltcGxleFswXS5meCkgewoJCQkJd2VpZ2h0ZWRTdW0oZXhwYW5kZWQsIDEgKyBjaGksIGNlbnRyb2lkLCAtY2hpLCB3b3JzdCk7CgkJCQlleHBhbmRlZC5meCA9IGYoZXhwYW5kZWQpOwoJCQkJaWYgKGV4cGFuZGVkLmZ4IDwgcmVmbGVjdGVkLmZ4KSB7CgkJCQkJdXBkYXRlU2ltcGxleChleHBhbmRlZCk7CgkJCQl9IGVsc2UgewoJCQkJCXVwZGF0ZVNpbXBsZXgocmVmbGVjdGVkKTsKCQkJCX0KCQkJfSBlbHNlIGlmIChyZWZsZWN0ZWQuZnggPj0gc2ltcGxleFtOIC0gMV0uZngpIHsKCQkJCWxldCBzaG91bGRSZWR1Y2UgPSBmYWxzZTsKCQkJCWlmIChyZWZsZWN0ZWQuZnggPiB3b3JzdC5meCkgewoJCQkJCXdlaWdodGVkU3VtKGNvbnRyYWN0ZWQsIDEgKyBwc2ksIGNlbnRyb2lkLCAtcHNpLCB3b3JzdCk7CgkJCQkJY29udHJhY3RlZC5meCA9IGYoY29udHJhY3RlZCk7CgkJCQkJaWYgKGNvbnRyYWN0ZWQuZnggPCB3b3JzdC5meCkgewoJCQkJCQl1cGRhdGVTaW1wbGV4KGNvbnRyYWN0ZWQpOwoJCQkJCX0gZWxzZSB7CgkJCQkJCXNob3VsZFJlZHVjZSA9IHRydWU7CgkJCQkJfQoJCQkJfSBlbHNlIHsKCQkJCQl3ZWlnaHRlZFN1bShjb250cmFjdGVkLCAxIC0gcHNpICogcmhvLCBjZW50cm9pZCwgcHNpICogcmhvLCB3b3JzdCk7CgkJCQkJY29udHJhY3RlZC5meCA9IGYoY29udHJhY3RlZCk7CgkJCQkJaWYgKGNvbnRyYWN0ZWQuZnggPCByZWZsZWN0ZWQuZngpIHsKCQkJCQkJdXBkYXRlU2ltcGxleChjb250cmFjdGVkKTsKCQkJCQl9IGVsc2UgewoJCQkJCQlzaG91bGRSZWR1Y2UgPSB0cnVlOwoJCQkJCX0KCQkJCX0KCQkJCWlmIChzaG91bGRSZWR1Y2UpIHsKCQkJCQlpZiAoc2lnbWEgPj0gMSkgewoJCQkJCQlicmVhazsKCQkJCQl9CgkJCQkJZm9yIChsZXQgaSA9IDE7IGkgPCBzaW1wbGV4Lmxlbmd0aDsgKytpKSB7CgkJCQkJCXdlaWdodGVkU3VtKHNpbXBsZXhbaV0sIDEgLSBzaWdtYSwgc2ltcGxleFswXSwgc2lnbWEsIHNpbXBsZXhbaV0pOwoJCQkJCQlzaW1wbGV4W2ldLmZ4ID0gZihzaW1wbGV4W2ldKTsKCQkJCQl9CgkJCQl9CgkJCX0gZWxzZSB7CgkJCQl1cGRhdGVTaW1wbGV4KHJlZmxlY3RlZCk7CgkJCX0KCQl9CgkJc2ltcGxleC5zb3J0KHNvcnRPcmRlcik7CgkJcmV0dXJuIHsgZng6IHNpbXBsZXhbMF0uZngsIHg6IHNpbXBsZXhbMF0gfTsKCQk+Cgl9",
  sl.annotateFunction(function (_f_1, _x0, _parameters) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _x0, _parameters",
    ); /* Primitive */
    const f = _f_1;
    const x0 = _x0;
    let parameters = _parameters || {};
    function weightedSum(ret, w1, v1, w2, v2) {
      for (let j = 0; j < ret.length; ++j) {
        ret[j] = w1 * v1[j] + w2 * v2[j];
      }
    }
    const maxIterations = parameters.maxIterations || x0.length * 200;
    const nonZeroDelta = parameters.nonZeroDelta || 1.05;
    const zeroDelta = parameters.zeroDelta || 0.001;
    const minErrorDelta = parameters.minErrorDelta || 1e-6;
    const minTolerance = parameters.minTolerance || 1e-5;
    const rho = parameters.rho !== undefined ? parameters.rho : 1;
    const chi = parameters.chi !== undefined ? parameters.chi : 2;
    const psi = parameters.psi !== undefined ? parameters.psi : -0.5;
    const sigma = parameters.sigma !== undefined ? parameters.sigma : 0.5;
    let maxDiff;
    const N = x0.length;
    const simplex = new Array(N + 1);
    simplex[0] = x0;
    simplex[0].fx = f(x0);
    simplex[0].id = 0;
    for (let i = 0; i < N; ++i) {
      const point = x0.slice();
      point[i] = point[i] ? point[i] * nonZeroDelta : zeroDelta;
      simplex[i + 1] = point;
      simplex[i + 1].fx = f(point);
      simplex[i + 1].id = i + 1;
    }
    function updateSimplex(value) {
      for (let i = 0; i < value.length; i++) {
        simplex[N][i] = value[i];
      }
      simplex[N].fx = value.fx;
    }
    const sortOrder = (a, b) => a.fx - b.fx;
    const centroid = x0.slice();
    const reflected = x0.slice();
    const contracted = x0.slice();
    const expanded = x0.slice();
    for (let iteration = 0; iteration < maxIterations; ++iteration) {
      simplex.sort(sortOrder);
      if (parameters.history) {
        const sortedSimplex = simplex.map((x) => {
          const state = x.slice();
          state.fx = x.fx;
          state.id = x.id;
          return state;
        });
        sortedSimplex.sort((a, b) => a.id - b.id);
        parameters.history.push({
          x: simplex[0].slice(),
          fx: simplex[0].fx,
          simplex: sortedSimplex,
        });
      }
      maxDiff = 0;
      for (let i = 0; i < N; ++i) {
        maxDiff = Math.max(maxDiff, Math.abs(simplex[0][i] - simplex[1][i]));
      }
      if (
        Math.abs(simplex[0].fx - simplex[N].fx) < minErrorDelta &&
        maxDiff < minTolerance
      ) {
        break;
      }
      for (let i = 0; i < N; ++i) {
        centroid[i] = 0;
        for (let j = 0; j < N; ++j) {
          centroid[i] += simplex[j][i];
        }
        centroid[i] /= N;
      }
      const worst = simplex[N];
      weightedSum(reflected, 1 + rho, centroid, -rho, worst);
      reflected.fx = f(reflected);
      if (reflected.fx < simplex[0].fx) {
        weightedSum(expanded, 1 + chi, centroid, -chi, worst);
        expanded.fx = f(expanded);
        if (expanded.fx < reflected.fx) {
          updateSimplex(expanded);
        } else {
          updateSimplex(reflected);
        }
      } else if (reflected.fx >= simplex[N - 1].fx) {
        let shouldReduce = false;
        if (reflected.fx > worst.fx) {
          weightedSum(contracted, 1 + psi, centroid, -psi, worst);
          contracted.fx = f(contracted);
          if (contracted.fx < worst.fx) {
            updateSimplex(contracted);
          } else {
            shouldReduce = true;
          }
        } else {
          weightedSum(contracted, 1 - psi * rho, centroid, psi * rho, worst);
          contracted.fx = f(contracted);
          if (contracted.fx < reflected.fx) {
            updateSimplex(contracted);
          } else {
            shouldReduce = true;
          }
        }
        if (shouldReduce) {
          if (sigma >= 1) {
            break;
          }
          for (let i = 1; i < simplex.length; ++i) {
            weightedSum(simplex[i], 1 - sigma, simplex[0], sigma, simplex[i]);
            simplex[i].fx = f(simplex[i]);
          }
        }
      } else {
        updateSimplex(reflected);
      }
    }
    simplex.sort(sortOrder);
    return { fx: simplex[0].fx, x: simplex[0] };
  }, ["f/1", "x0", "parameters"]),
]]);
_declareMethodList_3(["Float"], "OptimizationFunctions", [[
  ["ackleyFunction"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJeyA6eCB8CgkJCWxldCBkID0geC5zaXplOwoJCQlsZXQgcCA9IC0xLjAgKiBhICogZXhwKC0xLjAgKiBiICogc3FydCgoMS4wIC8gZCkgKiBzdW0oeCAqIHgpKSk7CgkJCWxldCBxID0gLTEuMCAqIGV4cCgoMS4wIC8gZCkgKiBzdW0oY29zKGMgKiB4KSkpOwoJCQlwICsgcSArIGEgKyBleHAoMS4wKQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _d = _size_1(_x);
      let _p = _asterisk_2(
        _asterisk_2(-1.0, _a),
        _exp_1(
          _asterisk_2(
            _asterisk_2(-1.0, _b),
            _sqrt_1(
              _asterisk_2(_solidus_2(1.0, _d), _sum_1(_asterisk_2(_x, _x))),
            ),
          ),
        ),
      );
      let _q = _asterisk_2(
        -1.0,
        _exp_1(
          _asterisk_2(_solidus_2(1.0, _d), _sum_1(_cos_1(_asterisk_2(_c, _x)))),
        ),
      );
      return _plusSign_2(_plusSign_2(_plusSign_2(_p, _q), _a), _exp_1(1.0));
    }, ["x"]);
  }, ["a", "b", "c"]),
], [
  ["himmelblausFunction"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJKHguc3F1YXJlICsgeSAtIDExLjApLnNxdWFyZSArICh4ICsgeS5zcXVhcmUgLSA3LjApLnNxdWFyZQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _plusSign_2(
      _square_1(_hyphenMinus_2(_plusSign_2(_square_1(_x), _y), 11.0)),
      _square_1(_hyphenMinus_2(_plusSign_2(_x, _square_1(_y)), 7.0)),
    );
  }, ["x", "y"]),
], [
  ["rosenbrockFunction"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6eCB8CgkJCWxldCBuID0geC5zaXplOwoJCQkxTC50byhuIC0gMUwpLnN1bSB7IDppIHwKCQkJCTEwMC4wICogKHhbaSArIDFdIC0geFtpXS5zcXVhcmUpLnNxdWFyZSArICgxLjAgLSB4W2ldKS5zcXVhcmUKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _n = _size_1(_x);
      return _sum_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _plusSign_2(
            _asterisk_2(
              100.0,
              _square_1(
                _hyphenMinus_2(
                  _at_2(_x, _plusSign_2(_i, 1n)),
                  _square_1(_at_2(_x, _i)),
                ),
              ),
            ),
            _square_1(_hyphenMinus_2(1.0, _at_2(_x, _i))),
          );
        }, ["i"]),
      );
    }, ["x"]);
  }, ["a", "b"]),
]]);
_declareMethodList_3(["List"], "OptimizationFunctions", [[
  ["goldsteinPriceFunction"],
  ["v"],
  "eyA6diB8CgkJbGV0IFt4LCB5XSA9IHY7CgkJbGV0IGYxID0geCArIHkgKyAxOwoJCWxldCBmMiA9IDE5IC0gKDE0ICogeCkgKyAoMyAqIHguc3F1YXJlKSAtICgxNCAqIHkpICsgKDYgKiB4ICogeSkgKyAoMyAqIHkuc3F1YXJlKTsKCQlsZXQgZjMgPSAoMiAqIHgpIC0gKDMgKiB5KTsKCQlsZXQgZjQgPSAxOCAtICgzMiAqIHgpICsgKDEyICogeC5zcXVhcmUpICsgKDQ4ICogeSkgLSAoMzYgKiB4ICogeSkgKyAoMjcgKiB5LnNxdWFyZSk7CgkJbGV0IGY1ID0gMSArIChmMS5zcXVhcmUgKiBmMik7CgkJbGV0IGY2ID0gMzAgKyAoZjMuc3F1YXJlICogZjQpOwoJCWY1ICogZjYKCX0=",
  sl.annotateFunction(function (_v) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_v, 2n);
    let _x = _at_2(__SplVar2, 1n);
    let _y = _at_2(__SplVar2, 2n);
    let _f1 = _plusSign_2(_plusSign_2(_x, _y), 1n);
    let _f2 = _plusSign_2(
      _plusSign_2(
        _hyphenMinus_2(
          _plusSign_2(
            _hyphenMinus_2(19n, _asterisk_2(14n, _x)),
            _asterisk_2(3n, _square_1(_x)),
          ),
          _asterisk_2(14n, _y),
        ),
        _asterisk_2(_asterisk_2(6n, _x), _y),
      ),
      _asterisk_2(3n, _square_1(_y)),
    );
    let _f3 = _hyphenMinus_2(_asterisk_2(2n, _x), _asterisk_2(3n, _y));
    let _f4 = _plusSign_2(
      _hyphenMinus_2(
        _plusSign_2(
          _plusSign_2(
            _hyphenMinus_2(18n, _asterisk_2(32n, _x)),
            _asterisk_2(12n, _square_1(_x)),
          ),
          _asterisk_2(48n, _y),
        ),
        _asterisk_2(_asterisk_2(36n, _x), _y),
      ),
      _asterisk_2(27n, _square_1(_y)),
    );
    let _f5 = _plusSign_2(1n, _asterisk_2(_square_1(_f1), _f2));
    let _f6 = _plusSign_2(30n, _asterisk_2(_square_1(_f3), _f4));
    return _asterisk_2(_f5, _f6);
  }, ["v"]),
], [
  ["griewankFunction"],
  ["x"],
  "eyA6eCB8CgkJbGV0IG4gPSB4LnNpemU7CgkJbGV0IGkgPSAxLjAudG8obi5GKTsKCQlsZXQgYSA9ICh4IF4gMi4wKS5zdW0gLyA0MDAwLjA7CgkJbGV0IGIgPSAoeCAvIGkuc3FydCkuY29zLnByb2R1Y3Q7CgkJYSAtIGIgKyAxLjAKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _n = _size_1(_x);
    let _i = _to_2(1.0, _F_1(_n));
    let _a = _solidus_2(_sum_1(_circumflexAccent_2(_x, 2.0)), 4000.0);
    let _b = _product_1(_cos_1(_solidus_2(_x, _sqrt_1(_i))));
    return _plusSign_2(_hyphenMinus_2(_a, _b), 1.0);
  }, ["x"]),
], [
  ["rastriginFunction"],
  ["x"],
  "eyA6eCB8CgkJbGV0IG4gPSB4LnNpemU7CgkJbGV0IGEgPSAxMC4wOwoJCShhICogbi5GKSArIDFMLnRvKG4pLnN1bSB7IDppIHwKCQkJeFtpXS5zcXVhcmUgLSAoYSAqICgyLjAucGkgKiB4W2ldKS5jb3MpCgkJfQoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _n = _size_1(_x);
    let _a = 10.0;
    return _plusSign_2(
      _asterisk_2(_a, _F_1(_n)),
      _sum_2(
        _to_2(1n, _n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _hyphenMinus_2(
            _square_1(_at_2(_x, _i)),
            _asterisk_2(_a, _cos_1(_asterisk_2(_pi_1(2.0), _at_2(_x, _i)))),
          );
        }, ["i"]),
      ),
    );
  }, ["x"]),
]]);
