_declareMethodList_3(["List"], "Contour", [[
  ["bourkeContourAlgorithm"],
  ["d", "x", "y", "z", "drawContour/6"],
  "eyA6ZCA6eCA6eSA6eiA6ZHJhd0NvbnRvdXIvNiB8CgkJbGV0IFttLCBuXSA9IGQuc2hhcGU7CgkJeyB4LnNpemUgPSBtIH0uYXNzZXJ0OwoJCXsgeS5zaXplID0gbiB9LmFzc2VydDsKCQl7IHouc2l6ZSA+IDBMIH0uYXNzZXJ0OwoJCXsgei5pc01vbm90b25pY2FsbHlJbmNyZWFzaW5nIH0uYXNzZXJ0OwoJCXsgZHJhd0NvbnRvdXIvNi5hcmd1bWVudENvdW50ID0gNkwgfS5hc3NlcnQ7CgkJdW5jaGVja2VkQm91cmtlQ29udG91ckFsZ29yaXRobSgKCQkJZCwKCQkJMC4wLAoJCQltIC0gMS4wLAoJCQkwLAoJCQluIC0gMS4wLAoJCQlMaXN0KHgpLAoJCQlMaXN0KHkpLAoJCQlGbG9hdCh6LnNpemUpLAoJCQlMaXN0KHopLAoJCQlkcmF3Q29udG91ci82CgkJKQoJfQ==",
  sl.annotateFunction(function (_d, _x, _y, _z, _drawContour_6) {
    sl.splArityCheck(
      _drawContour_6,
      6,
      "Function definition: _d, _x, _y, _z, _drawContour_6",
    ); /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_d), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    _assert_1(sl.annotateFunction(function () {
      /* Statements */
      return _equalsSign_2(_size_1(_x), _m);
    }, []));
    _assert_1(sl.annotateFunction(function () {
      /* Statements */
      return _equalsSign_2(_size_1(_y), _n);
    }, []));
    _assert_1(sl.annotateFunction(function () {
      /* Statements */
      return _greaterThanSign_2(_size_1(_z), 0n);
    }, []));
    _assert_1(sl.annotateFunction(function () {
      /* Statements */
      return _isMonotonicallyIncreasing_1(_z);
    }, []));
    _assert_1(sl.annotateFunction(function () {
      /* Statements */
      return _equalsSign_2(_argumentCount_1(_drawContour_6), 6n);
    }, []));
    return _uncheckedBourkeContourAlgorithm_10(
      _d,
      0.0,
      _hyphenMinus_2(_m, 1.0),
      0n,
      _hyphenMinus_2(_n, 1.0),
      _List_1(_x),
      _List_1(_y),
      _Float_1(_size_1(_z)),
      _List_1(_z),
      _drawContour_6,
    );
  }, ["d", "x", "y", "z", "drawContour/6"]),
], [
  ["uncheckedBourkeContourAlgorithm"],
  ["d", "ilb", "iub", "jlb", "jub", "x", "y", "nc", "z", "drawContour"],
  "eyA6ZCA6aWxiIDppdWIgOmpsYiA6anViIDp4IDp5IDpuYyA6eiA6ZHJhd0NvbnRvdXIgfAoJCTxwcmltaXRpdmU6CgkJLyogaHR0cHM6Ly9wYXVsYm91cmtlLm5ldC9wYXBlcnMvY29ucmVjLyAqLwoJCWxldCBkID0gX2Q7CgkJbGV0IGlsYiA9IF9pbGI7CgkJbGV0IGl1YiA9IF9pdWI7CgkJbGV0IGpsYiA9IF9qbGI7CgkJbGV0IGp1YiA9IF9qdWI7CgkJbGV0IHggPSBfeDsKCQlsZXQgeSA9IF95OwoJCWxldCBuYyA9IF9uYzsKCQlsZXQgeiA9IF96OwoJCWxldCBkcmF3Q29udG91ciA9IF9kcmF3Q29udG91cjsKCQlsZXQgaCA9IG5ldyBBcnJheSg1KTsKCQlsZXQgc2ggPSBuZXcgQXJyYXkoNSk7CgkJbGV0IHhoID0gbmV3IEFycmF5KDUpOwoJCWxldCB5aCA9IG5ldyBBcnJheSg1KTsKCQlsZXQgeHNlY3QgPSBmdW5jdGlvbihwMSwgcDIpIHsKCQkJcmV0dXJuIChoW3AyXSp4aFtwMV0taFtwMV0qeGhbcDJdKS8oaFtwMl0taFtwMV0pOwoJCX07CgkJbGV0IHlzZWN0ID0gZnVuY3Rpb24ocDEsIHAyKSB7CgkJCXJldHVybiAoaFtwMl0qeWhbcDFdLWhbcDFdKnloW3AyXSkvKGhbcDJdLWhbcDFdKTsKCQl9CgkJbGV0IHgxID0gMC4wOwoJCWxldCB4MiA9IDAuMDsKCQlsZXQgeTEgPSAwLjA7CgkJbGV0IHkyID0gMC4wOwoJCWxldCBpbSA9IFswLCAxLCAxLCAwXTsKCQlsZXQgam0gPSBbMCwgMCwgMSwgMV07CgkJbGV0IGNhc3RhYiA9IFsKCQkJWwoJCQkJWzAsIDAsIDhdLCBbMCwgMiwgNV0sIFs3LCA2LCA5XQoJCQldLAoJCQlbCgkJCQlbMCwgMywgNF0sIFsxLCAzLCAxXSwgWzQsIDMsIDBdCgkJCV0sCgkJCVsKCQkJCVs5LCA2LCA3XSwgWzUsIDIsIDBdLCBbOCwgMCwgMF0KCQkJXQoJCV07CgkJZm9yIChsZXQgaj0oanViLTEpO2o+PWpsYjtqLS0pIHsKCQkJZm9yIChsZXQgaT1pbGI7aTw9aXViLTE7aSsrKSB7CgkJCQlsZXQgdGVtcDEgPSBNYXRoLm1pbihkW2ldW2pdLGRbaV1baisxXSk7CgkJCQlsZXQgdGVtcDIgPSBNYXRoLm1pbihkW2krMV1bal0sZFtpKzFdW2orMV0pOwoJCQkJbGV0IGRtaW4gID0gTWF0aC5taW4odGVtcDEsdGVtcDIpOwoJCQkJdGVtcDEgPSBNYXRoLm1heChkW2ldW2pdLGRbaV1baisxXSk7CgkJCQl0ZW1wMiA9IE1hdGgubWF4KGRbaSsxXVtqXSxkW2krMV1baisxXSk7CgkJCQlsZXQgZG1heCAgPSBNYXRoLm1heCh0ZW1wMSx0ZW1wMik7CgkJCQlpZiAoZG1heD49elswXSYmZG1pbjw9eltuYy0xXSkgewoJCQkJCWZvciAobGV0IGs9MDtrPG5jO2srKykgewoJCQkJCQlpZiAoeltrXT49ZG1pbiYmeltrXTw9ZG1heCkgewoJCQkJCQkJZm9yIChsZXQgbT00O20+PTA7bS0tKSB7CgkJCQkJCQkJaWYgKG0+MCkgewoJCQkJCQkJCQloW21dID0gZFtpK2ltW20tMV1dW2oram1bbS0xXV0teltrXTsKCQkJCQkJCQkJeGhbbV0gPSB4W2kraW1bbS0xXV07CgkJCQkJCQkJCXloW21dID0geVtqK2ptW20tMV1dOwoJCQkJCQkJCX0gZWxzZSB7CgkJCQkJCQkJCWhbMF0gPSAwLjI1KihoWzFdK2hbMl0raFszXStoWzRdKTsKCQkJCQkJCQkJeGhbMF09MC41Kih4W2ldK3hbaSsxXSk7CgkJCQkJCQkJCXloWzBdPTAuNSooeVtqXSt5W2orMV0pOwoJCQkJCQkJCX0KCQkJCQkJCQlpZiAoaFttXT4wLjApIHsKCQkJCQkJCQkJc2hbbV0gPSAxOwoJCQkJCQkJCX0gZWxzZSBpZiAoaFttXTwwLjApIHsKCQkJCQkJCQkJc2hbbV0gPSAtMTsKCQkJCQkJCQl9IGVsc2UKCQkJCQkJCQlzaFttXSA9IDA7CgkJCQkJCQl9CgkJCQkJCQlmb3IgKGxldCBtPTE7bTw9NDttKyspIHsKCQkJCQkJCQlsZXQgbTEgPSBtOwoJCQkJCQkJCWxldCBtMiA9IDA7CgkJCQkJCQkJbGV0IG0zID0gbnVsbDsKCQkJCQkJCQlpZiAobSE9NCkgewoJCQkJCQkJCQltMyA9IG0rMTsKCQkJCQkJCQl9IGVsc2UgewoJCQkJCQkJCQltMyA9IDE7CgkJCQkJCQkJfQoJCQkJCQkJCWxldCBjYXNlVmFsdWUgPSBjYXN0YWJbc2hbbTFdKzFdW3NoW20yXSsxXVtzaFttM10rMV07CgkJCQkJCQkJaWYgKGNhc2VWYWx1ZSE9MCkgewoJCQkJCQkJCQlzd2l0Y2ggKGNhc2VWYWx1ZSkgewoJCQkJCQkJCQkJY2FzZSAxOgoJCQkJCQkJCQkJeDE9eGhbbTFdOwoJCQkJCQkJCQkJeTE9eWhbbTFdOwoJCQkJCQkJCQkJeDI9eGhbbTJdOwoJCQkJCQkJCQkJeTI9eWhbbTJdOwoJCQkJCQkJCQkJYnJlYWs7CgkJCQkJCQkJCQljYXNlIDI6CgkJCQkJCQkJCQl4MT14aFttMl07CgkJCQkJCQkJCQl5MT15aFttMl07CgkJCQkJCQkJCQl4Mj14aFttM107CgkJCQkJCQkJCQl5Mj15aFttM107CgkJCQkJCQkJCQlicmVhazsKCQkJCQkJCQkJCWNhc2UgMzoKCQkJCQkJCQkJCXgxPXhoW20zXTsKCQkJCQkJCQkJCXkxPXloW20zXTsKCQkJCQkJCQkJCXgyPXhoW20xXTsKCQkJCQkJCQkJCXkyPXloW20xXTsKCQkJCQkJCQkJCWJyZWFrOwoJCQkJCQkJCQkJY2FzZSA0OgoJCQkJCQkJCQkJeDE9eGhbbTFdOwoJCQkJCQkJCQkJeTE9eWhbbTFdOwoJCQkJCQkJCQkJeDI9eHNlY3QobTIsbTMpOwoJCQkJCQkJCQkJeTI9eXNlY3QobTIsbTMpOwoJCQkJCQkJCQkJYnJlYWs7CgkJCQkJCQkJCQljYXNlIDU6CgkJCQkJCQkJCQl4MT14aFttMl07CgkJCQkJCQkJCQl5MT15aFttMl07CgkJCQkJCQkJCQl4Mj14c2VjdChtMyxtMSk7CgkJCQkJCQkJCQl5Mj15c2VjdChtMyxtMSk7CgkJCQkJCQkJCQlicmVhazsKCQkJCQkJCQkJCWNhc2UgNjoKCQkJCQkJCQkJCXgxPXhoW20zXTsKCQkJCQkJCQkJCXkxPXloW20zXTsKCQkJCQkJCQkJCXgyPXhzZWN0KG0xLG0yKTsKCQkJCQkJCQkJCXkyPXlzZWN0KG0xLG0yKTsKCQkJCQkJCQkJCWJyZWFrOwoJCQkJCQkJCQkJY2FzZSA3OgoJCQkJCQkJCQkJeDE9eHNlY3QobTEsbTIpOwoJCQkJCQkJCQkJeTE9eXNlY3QobTEsbTIpOwoJCQkJCQkJCQkJeDI9eHNlY3QobTIsbTMpOwoJCQkJCQkJCQkJeTI9eXNlY3QobTIsbTMpOwoJCQkJCQkJCQkJYnJlYWs7CgkJCQkJCQkJCQljYXNlIDg6CgkJCQkJCQkJCQl4MT14c2VjdChtMixtMyk7CgkJCQkJCQkJCQl5MT15c2VjdChtMixtMyk7CgkJCQkJCQkJCQl4Mj14c2VjdChtMyxtMSk7CgkJCQkJCQkJCQl5Mj15c2VjdChtMyxtMSk7CgkJCQkJCQkJCQlicmVhazsKCQkJCQkJCQkJCWNhc2UgOToKCQkJCQkJCQkJCXgxPXhzZWN0KG0zLG0xKTsKCQkJCQkJCQkJCXkxPXlzZWN0KG0zLG0xKTsKCQkJCQkJCQkJCXgyPXhzZWN0KG0xLG0yKTsKCQkJCQkJCQkJCXkyPXlzZWN0KG0xLG0yKTsKCQkJCQkJCQkJCWJyZWFrOwoJCQkJCQkJCQkJZGVmYXVsdDoKCQkJCQkJCQkJCWJyZWFrOwoJCQkJCQkJCQl9CgkJCQkJCQkJCWRyYXdDb250b3VyKHgxLHkxLHgyLHkyLHpba10sQmlnSW50KGspICsgMW4pOwoJCQkJCQkJCX0KCQkJCQkJCX0KCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCQk+Cgl9",
  sl.annotateFunction(
    function (_d, _ilb, _iub, _jlb, _jub, _x, _y, _nc, _z, _drawContour) {
      /* Primitive */
      let d = _d;
      let ilb = _ilb;
      let iub = _iub;
      let jlb = _jlb;
      let jub = _jub;
      let x = _x;
      let y = _y;
      let nc = _nc;
      let z = _z;
      let drawContour = _drawContour;
      let h = new Array(5);
      let sh = new Array(5);
      let xh = new Array(5);
      let yh = new Array(5);
      let xsect = function (p1, p2) {
        return (h[p2] * xh[p1] - h[p1] * xh[p2]) / (h[p2] - h[p1]);
      };
      let ysect = function (p1, p2) {
        return (h[p2] * yh[p1] - h[p1] * yh[p2]) / (h[p2] - h[p1]);
      };
      let x1 = 0.0;
      let x2 = 0.0;
      let y1 = 0.0;
      let y2 = 0.0;
      let im = [0, 1, 1, 0];
      let jm = [0, 0, 1, 1];
      let castab = [
        [
          [0, 0, 8],
          [0, 2, 5],
          [7, 6, 9],
        ],
        [
          [0, 3, 4],
          [1, 3, 1],
          [4, 3, 0],
        ],
        [
          [9, 6, 7],
          [5, 2, 0],
          [8, 0, 0],
        ],
      ];
      for (let j = jub - 1; j >= jlb; j--) {
        for (let i = ilb; i <= iub - 1; i++) {
          let temp1 = Math.min(d[i][j], d[i][j + 1]);
          let temp2 = Math.min(d[i + 1][j], d[i + 1][j + 1]);
          let dmin = Math.min(temp1, temp2);
          temp1 = Math.max(d[i][j], d[i][j + 1]);
          temp2 = Math.max(d[i + 1][j], d[i + 1][j + 1]);
          let dmax = Math.max(temp1, temp2);
          if (dmax >= z[0] && dmin <= z[nc - 1]) {
            for (let k = 0; k < nc; k++) {
              if (z[k] >= dmin && z[k] <= dmax) {
                for (let m = 4; m >= 0; m--) {
                  if (m > 0) {
                    h[m] = d[i + im[m - 1]][j + jm[m - 1]] - z[k];
                    xh[m] = x[i + im[m - 1]];
                    yh[m] = y[j + jm[m - 1]];
                  } else {
                    h[0] = 0.25 * (h[1] + h[2] + h[3] + h[4]);
                    xh[0] = 0.5 * (x[i] + x[i + 1]);
                    yh[0] = 0.5 * (y[j] + y[j + 1]);
                  }
                  if (h[m] > 0.0) {
                    sh[m] = 1;
                  } else if (h[m] < 0.0) {
                    sh[m] = -1;
                  } else {
                    sh[m] = 0;
                  }
                }
                for (let m = 1; m <= 4; m++) {
                  let m1 = m;
                  let m2 = 0;
                  let m3 = null;
                  if (m != 4) {
                    m3 = m + 1;
                  } else {
                    m3 = 1;
                  }
                  let caseValue = castab[sh[m1] + 1][sh[m2] + 1][sh[m3] + 1];
                  if (caseValue != 0) {
                    switch (caseValue) {
                      case 1:
                        x1 = xh[m1];
                        y1 = yh[m1];
                        x2 = xh[m2];
                        y2 = yh[m2];
                        break;
                      case 2:
                        x1 = xh[m2];
                        y1 = yh[m2];
                        x2 = xh[m3];
                        y2 = yh[m3];
                        break;
                      case 3:
                        x1 = xh[m3];
                        y1 = yh[m3];
                        x2 = xh[m1];
                        y2 = yh[m1];
                        break;
                      case 4:
                        x1 = xh[m1];
                        y1 = yh[m1];
                        x2 = xsect(m2, m3);
                        y2 = ysect(m2, m3);
                        break;
                      case 5:
                        x1 = xh[m2];
                        y1 = yh[m2];
                        x2 = xsect(m3, m1);
                        y2 = ysect(m3, m1);
                        break;
                      case 6:
                        x1 = xh[m3];
                        y1 = yh[m3];
                        x2 = xsect(m1, m2);
                        y2 = ysect(m1, m2);
                        break;
                      case 7:
                        x1 = xsect(m1, m2);
                        y1 = ysect(m1, m2);
                        x2 = xsect(m2, m3);
                        y2 = ysect(m2, m3);
                        break;
                      case 8:
                        x1 = xsect(m2, m3);
                        y1 = ysect(m2, m3);
                        x2 = xsect(m3, m1);
                        y2 = ysect(m3, m1);
                        break;
                      case 9:
                        x1 = xsect(m3, m1);
                        y1 = ysect(m3, m1);
                        x2 = xsect(m1, m2);
                        y2 = ysect(m1, m2);
                        break;
                      default:
                        break;
                    }
                    drawContour(x1, y1, x2, y2, z[k], BigInt(k) + 1n);
                  }
                }
              }
            }
          }
        }
      }
    },
    ["d", "ilb", "iub", "jlb", "jub", "x", "y", "nc", "z", "drawContour"],
  ),
]]);
