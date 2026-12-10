/*  Requires: LibraryItem  */

_declareTrait_2("@Colour", "Colour");
_declareMethodList_3(["@Colour"], "Colour", [[
  ["Colour"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["alpha"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2FscGhhJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "alpha");
  }, ["self"]),
], [
  ["blue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2IudGhpcmQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _third_1(_rgb_1(_self));
  }, ["self"]),
], [
  ["chroma"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQltZXRob2QuY2FzZU9mKAoJCQlbCgkJCQknUCcgLT4gewoJCQkJCWxldCBbciwgZywgYl0gPSBzZWxmLnJnYjsKCQkJCQlsZXQgYWxwaGEgPSAwLjUgKiAoKDIuMCAqIHIpIC0gZyAtIGIpOwoJCQkJCWxldCBiZXRhID0gKDMuc3FydCAvIDIuMCkgKiAoZyAtIGIpOwoJCQkJCShhbHBoYS5zcXVhcmUgKyBiZXRhLnNxdWFyZSkuc3FydAoJCQkJfSwKCQkJCSdSJyAtPiB7CgkJCQkJbGV0IHJnYiA9IHNlbGYucmdiOwoJCQkJCXJnYi5tYXggLSByZ2IubWluCgkJCQl9CgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "P",
        sl.annotateFunction(function () {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(_rgb_1(_self), 3n);
          let _r = _at_2(__SplVar1, 1n);
          let _g = _at_2(__SplVar1, 2n);
          let _b = _at_2(__SplVar1, 3n);
          let _alpha = _asterisk_2(
            0.5,
            _hyphenMinus_2(_hyphenMinus_2(_asterisk_2(2.0, _r), _g), _b),
          );
          let _beta = _asterisk_2(
            _solidus_2(_sqrt_1(3n), 2.0),
            _hyphenMinus_2(_g, _b),
          );
          return _sqrt_1(_plusSign_2(_square_1(_alpha), _square_1(_beta)));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "R",
        sl.annotateFunction(function () {
          /* Statements */
          let _rgb = _rgb_1(_self);
          return _hyphenMinus_2(_max_1(_rgb), _min_1(_rgb));
        }, []),
      ),
    ]);
  }, ["self", "method"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQknPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+JywKCQkJJzxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIlIi8+Jy5mb3JtYXQoWwoJCQkJc2VsZi5oZXhUcmlwbGV0CgkJCV0pLAoJCQknPC9zdmc+JwoJCV0uam9pblN2ZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _joinSvg_1([
      '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">',
      _format_2('<rect x="0" y="0" width="100" height="100" fill="%"/>', [
        _hexTriplet_1(_self),
      ]),
      "</svg>",
    ]);
  }, ["self"]),
], [
  ["green"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2Iuc2Vjb25kCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _second_1(_rgb_1(_self));
  }, ["self"]),
], [
  ["hexTriplet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmFscGhhLmlzT25lLmlmIHsKCQkJc2VsZi5yZ2IKCQl9IHsKCQkJc2VsZi5yZ2JhCgkJfTsKCQknIycgKysgYy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCAqIDI1NS4wKS5yb3VuZC5ieXRlSGV4U3RyaW5nCgkJfS5zdHJpbmdDYXRlbmF0ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _if_3(
      _isOne_1(_alpha_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _rgb_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _rgba_1(_self);
      }, []),
    );
    return _plusSignPlusSign_2(
      "#",
      _stringCatenate_1(_collect_2(
        _c,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _byteHexString_1(_round_1(_asterisk_2(_each, 255.0)));
        }, ["each"]),
      )),
    );
  }, ["self"]),
], [
  ["hsl"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2IucmdiVG9Ic2wKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rgbToHsl_1(_rgb_1(_self));
  }, ["self"]),
], [
  ["hsv"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2IucmdiVG9Ic3YKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rgbToHsv_1(_rgb_1(_self));
  }, ["self"]),
], [
  ["hue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oc3YuZmlyc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_hsv_1(_self));
  }, ["self"]),
], [
  ["isBlack"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0dyZXlPZigwLjApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGreyOf_2(_self, 0.0);
  }, ["self"]),
], [
  ["isBlue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ibHVlID4gKHNlbGYuZ3JlZW4gKyAwLjMpICYgewoJCQlzZWxmLmJsdWUgPiAoc2VsZi5yZWQgKyAwLjMpICYgewoJCQkJKHNlbGYuZ3JlZW4gLSBzZWxmLnJlZCkuYWJzIDwgMC40CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_blue_1(_self), _plusSign_2(_green_1(_self), 0.3)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_blue_1(_self), _plusSign_2(_red_1(_self), 0.3)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(
              _abs_1(_hyphenMinus_2(_green_1(_self), _red_1(_self))),
              0.4,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isCyan"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWQgPCAwLjA1ICYgewoJCQlzZWxmLmdyZWVuLm1pbihzZWxmLmJsdWUpID4gMC41ICYgewoJCQkJKHNlbGYuZ3JlZW4gLSBzZWxmLmJsdWUpLmFicyA8IDAuMgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _lessThanSign_2(_red_1(_self), 0.05),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_min_2(_green_1(_self), _blue_1(_self)), 0.5),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(
              _abs_1(_hyphenMinus_2(_green_1(_self), _blue_1(_self))),
              0.2,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isGreen"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmVlbiA+IChzZWxmLmJsdWUgKyAwLjMpICYgewoJCQlzZWxmLmdyZWVuID4gKHNlbGYucmVkICsgMC4zKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_green_1(_self), _plusSign_2(_blue_1(_self), 0.3)),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(
          _green_1(_self),
          _plusSign_2(_red_1(_self), 0.3),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isGrey"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZhbHVlID0gc2VsZi5yZWQ7CgkJc2VsZi5ncmVlbiA9IHZhbHVlICYgewoJCQlzZWxmLmJsdWUgPSB2YWx1ZSAmIHsKCQkJCXZhbHVlICE9IDEgJiB7CgkJCQkJdmFsdWUgIT0gMAoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _value = _red_1(_self);
    return _ampersand_2(
      _equalsSign_2(_green_1(_self), _value),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_blue_1(_self), _value),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _exclamationMarkEqualsSign_2(_value, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(_value, 0n);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isGreyOf"],
  ["self", "value"],
  "eyA6c2VsZiA6dmFsdWUgfAoJCXNlbGYucmVkID0gdmFsdWUgJiB7CgkJCXNlbGYuZ3JlZW4gPSB2YWx1ZSAmIHsKCQkJCXNlbGYuYmx1ZSA9IHZhbHVlCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _value) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_red_1(_self), _value),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_green_1(_self), _value),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_blue_1(_self), _value);
          }, []),
        );
      }, []),
    );
  }, ["self", "value"]),
], [
  ["isMagenta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmVlbiA8IDAuMDUgJiB7CgkJCXNlbGYucmVkLm1pbihzZWxmLmJsdWUpID4gMC40ICYgewoJCQkJKHNlbGYucmVkIC0gc2VsZi5ibHVlKS5hYnMgPCAwLjMKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _lessThanSign_2(_green_1(_self), 0.05),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_min_2(_red_1(_self), _blue_1(_self)), 0.4),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(
              _abs_1(_hyphenMinus_2(_red_1(_self), _blue_1(_self))),
              0.3,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isOpaque"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbHBoYSA9IDEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_alpha_1(_self), 1n);
  }, ["self"]),
], [
  ["isRed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWQgPiAoc2VsZi5ncmVlbiArIDAuNCkgJiB7CgkJCXNlbGYucmVkID4gKHNlbGYuYmx1ZSArIDAuNikgJiB7CgkJCQkoc2VsZi5ncmVlbiAtIHNlbGYuYmx1ZSkuYWJzIDwgMC40CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_red_1(_self), _plusSign_2(_green_1(_self), 0.4)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_red_1(_self), _plusSign_2(_blue_1(_self), 0.6)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(
              _abs_1(_hyphenMinus_2(_green_1(_self), _blue_1(_self))),
              0.4,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isTransparent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbHBoYS5pc1plcm8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_alpha_1(_self));
  }, ["self"]),
], [
  ["isValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2JhLmlzVmFsaWRSZ2JhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isValidRgba_1(_rgba_1(_self));
  }, ["self"]),
], [
  ["isWhite"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0dyZXlPZigxKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGreyOf_2(_self, 1n);
  }, ["self"]),
], [
  ["isYellow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ibHVlIDwgMC4xICYgewoJCQlzZWxmLnJlZC5taW4oc2VsZi5ncmVlbikgPiAwLjUgJiB7CgkJCQkoc2VsZi5yZWQgLSBzZWxmLmdyZWVuKS5hYnMgPCAwLjIKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _lessThanSign_2(_blue_1(_self), 0.1),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_min_2(_red_1(_self), _green_1(_self)), 0.5),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(
              _abs_1(_hyphenMinus_2(_red_1(_self), _green_1(_self))),
              0.2,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["linearRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2IKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rgb_1(_self);
  }, ["self"]),
], [
  ["red"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2IuZmlyc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_rgb_1(_self));
  }, ["self"]),
], [
  ["relativeLuminance"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmdiICogWzAuMjEyNiAwLjcxNTIgMC4wNzIyXSkuc3VtCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_asterisk_2(_rgb_1(_self), [0.2126, 0.7152, 0.0722]));
  }, ["self"]),
], [
  ["rgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ3JnYicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "rgb");
  }, ["self"]),
], [
  ["rgbString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZhbGlkLmlmIHsKCQkJbGV0IFtyLCBnLCBiXSA9IChGbG9hdChzZWxmLnJnYikgKiAyNTUpLnJvdW5kOwoJCQlsZXQgYWxwaGEgPSBzZWxmLmFscGhhOwoJCQkoYWxwaGEgPSAxKS5pZiB7CgkJCQkncmdiKCUsJSwlKScuZm9ybWF0KFtyLCBnLCBiXSkKCQkJfSB7CgkJCQkncmdiYSglLCUsJSwlKScuZm9ybWF0KFtyLCBnLCBiLCBhbHBoYV0pCgkJCX0KCQl9IHsKCQkJJ3JnYmEoMjU1LDI1NSwyNTUsMCknCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isValid_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(
          _round_1(_asterisk_2(_Float_1(_rgb_1(_self)), 255n)),
          3n,
        );
        let _r = _at_2(__SplVar2, 1n);
        let _g = _at_2(__SplVar2, 2n);
        let _b = _at_2(__SplVar2, 3n);
        let _alpha = _alpha_1(_self);
        return _if_3(
          _equalsSign_2(_alpha, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _format_2("rgb(%,%,%)", [_r, _g, _b]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _format_2("rgba(%,%,%,%)", [_r, _g, _b, _alpha]);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return "rgba(255,255,255,0)";
      }, []),
    );
  }, ["self"]),
], [
  ["rgba"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2IgKysgW3NlbGYuYWxwaGFdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(_rgb_1(_self), [_alpha_1(_self)]);
  }, ["self"]),
]]);
_declareType_6(
  "RgbColour",
  false,
  "Colour",
  ["@Object", "@Copy", "@Store", "@Equal", "@Colour"],
  ["rgb", "alpha"],
  "List",
);
_declareMethodList_3(["RgbColour"], "Colour", [[
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2IgOj0gWzAuMCwgMC4wLCAwLjBdOwoJCXNlbGYuYWxwaGEgOj0gMS4wOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _rgbMutateInPlace_2(_self, [0.0, 0.0, 0.0]);
    _alphaMutateInPlace_2(_self, 1.0);
    return _self;
  }, ["self"]),
], [
  ["lighten"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJUmdiQ29sb3VyKAoJCQlzZWxmLnJnYi5saW5lYXJJbnRlcnBvbGF0aW9uKAoJCQkJWzEuMCwgMS4wLCAxLjBdLAoJCQkJYU51bWJlcgoJCQkpLAoJCQlzZWxmLmFscGhhCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _RgbColour_2(
      _linearInterpolation_3(_rgb_1(_self), [1.0, 1.0, 1.0], _aNumber),
      _alpha_1(_self),
    );
  }, ["self", "aNumber"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmdiQ29sb3VyKAoJCQkxLjAgLSBzZWxmLnJnYiwKCQkJc2VsZi5hbHBoYQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RgbColour_2(_hyphenMinus_2(1.0, _rgb_1(_self)), _alpha_1(_self));
  }, ["self"]),
], [
  ["over"],
  ["self", "aColour"],
  "eyA6c2VsZiA6YUNvbG91ciB8CgkJbGV0IGFscGhhID0gMS4wIC0gKCgxLjAgLSBhQ29sb3VyLmFscGhhKSAqICgxLjAgLSBzZWxmLmFscGhhKSk7CgkJbGV0IG0gPSBzZWxmLmFscGhhICogKDEuMCAtIGFDb2xvdXIuYWxwaGEpIC8gYWxwaGE7CgkJbGV0IG4gPSBhQ29sb3VyLmFscGhhIC8gYWxwaGE7CgkJUmdiQ29sb3VyKAoJCQkoc2VsZi5yZ2IgKiBtKSArIChhQ29sb3VyLnJnYiAqIG4pLAoJCQlhbHBoYQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aColour) {
    /* Statements */
    let _alpha = _hyphenMinus_2(
      1.0,
      _asterisk_2(
        _hyphenMinus_2(1.0, _alpha_1(_aColour)),
        _hyphenMinus_2(1.0, _alpha_1(_self)),
      ),
    );
    let _m = _solidus_2(
      _asterisk_2(_alpha_1(_self), _hyphenMinus_2(1.0, _alpha_1(_aColour))),
      _alpha,
    );
    let _n = _solidus_2(_alpha_1(_aColour), _alpha);
    return _RgbColour_2(
      _plusSign_2(
        _asterisk_2(_rgb_1(_self), _m),
        _asterisk_2(_rgb_1(_aColour), _n),
      ),
      _alpha,
    );
  }, ["self", "aColour"]),
], [
  ["srgbDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmdiQ29sb3VyKHNlbGYucmdiLnNyZ2JEZWNvZGUsIHNlbGYuYWxwaGEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RgbColour_2(_srgbDecode_1(_rgb_1(_self)), _alpha_1(_self));
  }, ["self"]),
], [
  ["srgbEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmdiQ29sb3VyKHNlbGYucmdiLnNyZ2JFbmNvZGUsIHNlbGYuYWxwaGEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RgbColour_2(_srgbEncode_1(_rgb_1(_self)), _alpha_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Colour", [[
  ["Colour"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6YSBGbG9hdFZlY3RvciB8CgkJCWEuc2l6ZS5jYXNlT2YoCgkJCQlbCgkJCQkJMyAtPiB7IFJnYkNvbG91cihhLCAxLjApIH0sCgkJCQkJNCAtPiB7IFJnYkNvbG91cihhLmZpcnN0KDMpLCBhWzRdKSB9CgkJCQldCgkJCSkgewoJCQkJc2VsZi5lcnJvcignQ29sb3VyJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_a) {
        /* Statements */
        _a = _FloatVector_1(_a);
        return _caseOf_3(
          _size_1(_a),
          [
            _hyphenMinusGreaterThanSign_2(
              3n,
              sl.annotateFunction(function () {
                /* Statements */
                return _RgbColour_2(_a, 1.0);
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              4n,
              sl.annotateFunction(function () {
                /* Statements */
                return _RgbColour_2(_first_2(_a, 3n), _at_2(_a, 4n));
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Colour");
          }, []),
        );
      }, ["a"]),
    );
  }, ["self"]),
], [
  ["HsvColour"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCVJnYkNvbG91cigKCQkJRmxvYXQoc2VsZikuaHN2VG9SZ2IsCgkJCWFscGhhCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _alpha) {
    /* Statements */
    return _RgbColour_2(_hsvToRgb_1(_Float_1(_self)), _alpha);
  }, ["self", "alpha"]),
], [
  ["HsvColour"],
  ["self"],
  "eyA6c2VsZiB8CgkJSHN2Q29sb3VyKHNlbGYsIDEuMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _HsvColour_2(_self, 1.0);
  }, ["self"]),
], [
  ["RgbColour"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCXNlbGYuYXRWZWN0b3JPckVsZW1lbnR3aXNlIHsgOnYgRmxvYXRWZWN0b3IgfAoJCQlsZXQgW3IsIGcsIGJdID0gdjsKCQkJdW5jaGVja2VkUmdiQ29sb3VyKFtyLCBnLCBiXSwgYWxwaGEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _alpha) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        _v = _FloatVector_1(_v);
        let __SplVar3 = _assertIsOfSize_2(_v, 3n);
        let _r = _at_2(__SplVar3, 1n);
        let _g = _at_2(__SplVar3, 2n);
        let _b = _at_2(__SplVar3, 3n);
        return _uncheckedRgbColour_2([_r, _g, _b], _alpha);
      }, ["v"]),
    );
  }, ["self", "alpha"]),
], [
  ["RgbColour"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmdiQ29sb3VyKHNlbGYsIDEuMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RgbColour_2(_self, 1.0);
  }, ["self"]),
], [
  ["RybColour"],
  ["ryb", "alpha"],
  "eyA6cnliIDphbHBoYSB8CgkJcnliLmF0VmVjdG9yT3JFbGVtZW50d2lzZSB7IDp2IHwKCQkJUmdiQ29sb3VyKHYucnliVG9SZ2IsIGFscGhhKQoJCX0KCX0=",
  sl.annotateFunction(function (_ryb, _alpha) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _ryb,
      sl.annotateFunction(function (_v) {
        /* Statements */
        return _RgbColour_2(_rybToRgb_1(_v), _alpha);
      }, ["v"]),
    );
  }, ["ryb", "alpha"]),
], [
  ["RybColour"],
  ["ryb"],
  "eyA6cnliIHwKCQlSeWJDb2xvdXIocnliLCAxLjApCgl9",
  sl.annotateFunction(function (_ryb) {
    /* Statements */
    return _RybColour_2(_ryb, 1.0);
  }, ["ryb"]),
], [
  ["isBlue"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyKHNlbGYpLmlzQmx1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBlue_1(_Colour_1(_self));
  }, ["self"]),
], [
  ["isCyan"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyKHNlbGYpLmlzQ3lhbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isCyan_1(_Colour_1(_self));
  }, ["self"]),
], [
  ["isGreen"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyKHNlbGYpLmlzR3JlZW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGreen_1(_Colour_1(_self));
  }, ["self"]),
], [
  ["isGrey"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyKHNlbGYpLmlzR3JleQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGrey_1(_Colour_1(_self));
  }, ["self"]),
], [
  ["isMagenta"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyKHNlbGYpLmlzTWFnZW50YQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isMagenta_1(_Colour_1(_self));
  }, ["self"]),
], [
  ["isRed"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyKHNlbGYpLmlzUmVkCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isRed_1(_Colour_1(_self));
  }, ["self"]),
], [
  ["isYellow"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyKHNlbGYpLmlzWWVsbG93Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isYellow_1(_Colour_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Fraction", "Integer"], "Colour", [[
  ["adobeRgbDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiBeICg1NjMgLyAyNTYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_self, _solidus_2(563n, 256n));
  }, ["self"]),
], [
  ["adobeRgbEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiBeICgyNTYgLyA1NjMpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_self, _solidus_2(256n, 563n));
  }, ["self"]),
], [
  ["black"],
  ["alpha"],
  "eyA6YWxwaGEgfAoJCVJnYkNvbG91cihbMC4wLCAwLjAsIDAuMF0sIGFscGhhKQoJfQ==",
  sl.annotateFunction(function (_alpha) {
    /* Statements */
    return _RgbColour_2([0.0, 0.0, 0.0], _alpha);
  }, ["alpha"]),
], [
  ["blue"],
  ["alpha"],
  "eyA6YWxwaGEgfAoJCVJnYkNvbG91cihbMC4wLCAwLjAsIDEuMF0sIGFscGhhKQoJfQ==",
  sl.annotateFunction(function (_alpha) {
    /* Statements */
    return _RgbColour_2([0.0, 0.0, 1.0], _alpha);
  }, ["alpha"]),
], [
  ["cubeHelix"],
  ["start", "rotations", "hue", "gamma"],
  "eyA6c3RhcnQgOnJvdGF0aW9ucyA6aHVlIDpnYW1tYSB8CgkJeyA6bGFtYmRhIHwKCQkJbGFtYmRhLmlzQmV0d2VlbigwLjAsIDEuMCkuaWYgewoJCQkJbGV0IHBoaSA9IDIuMC5waSAqICgoc3RhcnQgLyAzLjApICsgKHJvdGF0aW9ucyAqIGxhbWJkYSkpOwoJCQkJbGV0IGUgPSBsYW1iZGEgXiBnYW1tYTsKCQkJCWxldCBhbHBoYSA9IGh1ZSAqIGUgKiAoMS4wIC0gZSkgLyAyLjA7CgkJCQlsZXQgbSA9IFstMC4xNDg2MSAxLjc4Mjc3OyAtMC4yOTIyNyAtMC45MDY0OTsgMS45NzI5NCAwLjBdOwoJCQkJZSArIChhbHBoYSAqIG0uZG90KFtwaGkuY29zIHBoaS5zaW5dKSkKCQkJfSB7CgkJCQlsYW1iZGEuZXJyb3IoJ2N1YmVIZWxpeDogaW52YWxpZCBpbnB1dCcpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_start, _rotations, _hue, _gamma) {
    /* Statements */
    return sl.annotateFunction(function (_lambda) {
      /* Statements */
      return _if_3(
        _isBetween_3(_lambda, 0.0, 1.0),
        sl.annotateFunction(function () {
          /* Statements */
          let _phi = _asterisk_2(
            _pi_1(2.0),
            _plusSign_2(
              _solidus_2(_start, 3.0),
              _asterisk_2(_rotations, _lambda),
            ),
          );
          let _e = _circumflexAccent_2(_lambda, _gamma);
          let _alpha = _solidus_2(
            _asterisk_2(_asterisk_2(_hue, _e), _hyphenMinus_2(1.0, _e)),
            2.0,
          );
          let _m = [[-0.14861, 1.78277], [-0.29227, -0.90649], [1.97294, 0.0]];
          return _plusSign_2(
            _e,
            _asterisk_2(_alpha, _dot_2(_m, [_cos_1(_phi), _sin_1(_phi)])),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_lambda, "cubeHelix: invalid input");
        }, []),
      );
    }, ["lambda"]);
  }, ["start", "rotations", "hue", "gamma"]),
], [
  ["green"],
  ["alpha"],
  "eyA6YWxwaGEgfAoJCVJnYkNvbG91cihbMC4wLCAxLjAsIDAuMF0sIGFscGhhKQoJfQ==",
  sl.annotateFunction(function (_alpha) {
    /* Statements */
    return _RgbColour_2([0.0, 1.0, 0.0], _alpha);
  }, ["alpha"]),
], [
  ["greyLevel"],
  ["level", "alpha"],
  "eyA6bGV2ZWwgOmFscGhhIHwKCQlSZ2JDb2xvdXIoW2xldmVsLCBsZXZlbCwgbGV2ZWxdLCBhbHBoYSkKCX0=",
  sl.annotateFunction(function (_level, _alpha) {
    /* Statements */
    return _RgbColour_2([_level, _level, _level], _alpha);
  }, ["level", "alpha"]),
], [
  ["greyLevel"],
  ["level"],
  "eyA6bGV2ZWwgfAoJCWxldmVsLmdyZXlMZXZlbCgxLjApCgl9",
  sl.annotateFunction(function (_level) {
    /* Statements */
    return _greyLevel_2(_level, 1.0);
  }, ["level"]),
], [
  ["greyLevelOrTransparent"],
  ["level"],
  "eyA6bGV2ZWwgfAoJCWxldmVsLmlzVmVyeUNsb3NlKDEuMCkuaWYgewoJCQlncmV5TGV2ZWwoMS4wLCAwLjApCgkJfSB7CgkJCWxldmVsLmdyZXlMZXZlbAoJCX0KCX0=",
  sl.annotateFunction(function (_level) {
    /* Statements */
    return _if_3(
      _isVeryClose_2(_level, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _greyLevel_2(1.0, 0.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _greyLevel_1(_level);
      }, []),
    );
  }, ["level"]),
], [
  ["lightnessCie"],
  ["y", "yn"],
  "eyA6eSA6eW4gfAoJCWxldCBmID0geyA6eSA6eW4gfAoJCQlsZXQgeXluID0geSAvIHluOwoJCQkoeXluID4gKCgyNC4wIC8gMTE2LjApIF4gMy4wKSkuaWYgewoJCQkJeXluLmN1YmVSb290CgkJCX0gewoJCQkJKCg4NDEgLyAxMDgpICogeXluKSArICgxNiAvIDExNikKCQkJfQoJCX07CgkJMTE2LjAgKiBmKHkgKiAxMDAuMCwgeW4gKiAxMDAuMCkgLSAxNi4wCgl9",
  sl.annotateFunction(function (_y, _yn) {
    /* Statements */
    let _f_2 = sl.annotateFunction(function (_y, _yn) {
      /* Statements */
      let _yyn = _solidus_2(_y, _yn);
      return _if_3(
        _greaterThanSign_2(
          _yyn,
          _circumflexAccent_2(_solidus_2(24.0, 116.0), 3.0),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _cubeRoot_1(_yyn);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _asterisk_2(_solidus_2(841n, 108n), _yyn),
            _solidus_2(16n, 116n),
          );
        }, []),
      );
    }, ["y", "yn"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _hyphenMinus_2(
      _asterisk_2(116.0, _f_2(_asterisk_2(_y, 100.0), _asterisk_2(_yn, 100.0))),
      16.0,
    );
  }, ["y", "yn"]),
], [
  ["red"],
  ["alpha"],
  "eyA6YWxwaGEgfAoJCVJnYkNvbG91cihbMS4wLCAwLjAsIDAuMF0sIGFscGhhKQoJfQ==",
  sl.annotateFunction(function (_alpha) {
    /* Statements */
    return _RgbColour_2([1.0, 0.0, 0.0], _alpha);
  }, ["alpha"]),
], [
  ["saturate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jbGlwKDAuMCwgMS4wKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _clip_3(_self, 0.0, 1.0);
  }, ["self"]),
], [
  ["srgbDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09uZS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJKHNlbGYgPD0gMC4wNDA0NSkuaWYgewoJCQkJc2VsZiAvIDEyLjkyCgkJCX0gewoJCQkJbGV0IGEgPSAwLjA1NTsKCQkJCSgoc2VsZiArIGEpIC8gKDEuMCArIGEpKSBeIDIuNAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, 0.04045),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(_self, 12.92);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = 0.055;
            return _circumflexAccent_2(
              _solidus_2(_plusSign_2(_self, _a), _plusSign_2(1.0, _a)),
              2.4,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["srgbEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09uZS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJKHNlbGYgPD0gMC4wMDMxMzA4KS5pZiB7CgkJCQkxMi45MiAqIHNlbGYKCQkJfSB7CgkJCQlsZXQgYSA9IDAuMDU1OwoJCQkJKDEuMCArIGEpICogKHNlbGYgXiAoMS4wIC8gMi40KSkgLSBhCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, 0.0031308),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(12.92, _self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = 0.055;
            return _hyphenMinus_2(
              _asterisk_2(
                _plusSign_2(1.0, _a),
                _circumflexAccent_2(_self, _solidus_2(1.0, 2.4)),
              ),
              _a,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["turboGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly9naXN0LmdpdGh1Yi5jb20vbWlraGFpbG92LXdvcmsvMGQxNzc0NjVhODE1MWViNmVkZTE3NjhkNTFkNDc2YzcgKi8KCQlsZXQga1JlZFZlYzQgPSBbMC4xMzU3MjEzOCwgNC42MTUzOTI2MCwgLTQyLjY2MDMyMjU4LCAxMzIuMTMxMDgyMzRdOwoJCWxldCBrR3JlZW5WZWM0ID0gWzAuMDkxNDAyNjEsIDIuMTk0MTg4MzksIDQuODQyOTY2NTgsIC0xNC4xODUwMzMzM107CgkJbGV0IGtCbHVlVmVjNCA9IFswLjEwNjY3MzMwLCAxMi42NDE5NDYwOCwgLTYwLjU4MjA0ODM2LCAxMTAuMzYyNzY3NzFdOwoJCWxldCBrUmVkVmVjMiA9IFstMTUyLjk0MjM5Mzk2LCA1OS4yODYzNzk0M107CgkJbGV0IGtHcmVlblZlYzIgPSBbNC4yNzcyOTg1NywgMi44Mjk1NjYwNF07CgkJbGV0IGtCbHVlVmVjMiA9IFstODkuOTAzMTA5MTIsIDI3LjM0ODI0OTczXTsKCQlsZXQgeiA9IHsgOnYgfCB2WzNdIH07CgkJbGV0IHp3ID0geyA6diB8IFt2WzNdLCB2WzRdXSB9OwoJCWxldCB4ID0gc2VsZi5zYXR1cmF0ZTsKCQlsZXQgdjQgPSBbMS4wLCB4LCB4ICogeCwgeCAqIHggKiB4XTsKCQlsZXQgdjIgPSBbdjQuencgKiB2NC56XTsKCQlbCgkJCWRvdCh2NCwga1JlZFZlYzQpICsgZG90KHYyLCBrUmVkVmVjMiksCgkJCWRvdCh2NCwga0dyZWVuVmVjNCkgKyBkb3QodjIsIGtHcmVlblZlYzIpLAoJCQlkb3QodjQsIGtCbHVlVmVjNCkgKyBkb3QodjIsIGtCbHVlVmVjMikKCQldLmNhdGVuYXRlLnNhdHVyYXRlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _kRedVec4 = [0.13572138, 4.61539260, -42.66032258, 132.13108234];
    let _kGreenVec4 = [0.09140261, 2.19418839, 4.84296658, -14.18503333];
    let _kBlueVec4 = [0.10667330, 12.64194608, -60.58204836, 110.36276771];
    let _kRedVec2 = [-152.94239396, 59.28637943];
    let _kGreenVec2 = [4.27729857, 2.82956604];
    let _kBlueVec2 = [-89.90310912, 27.34824973];
    let _z_1 = sl.annotateFunction(function (_v) {
      /* Statements */
      return _at_2(_v, 3n);
    }, ["v"]);
    sl.splArityCheck(_z_1, 1, "Initializer: _z_1");
    let _zw_1 = sl.annotateFunction(function (_v) {
      /* Statements */
      return [_at_2(_v, 3n), _at_2(_v, 4n)];
    }, ["v"]);
    sl.splArityCheck(_zw_1, 1, "Initializer: _zw_1");
    let _x = _saturate_1(_self);
    let _v4 = [
      1.0,
      _x,
      _asterisk_2(_x, _x),
      _asterisk_2(_asterisk_2(_x, _x), _x),
    ];
    let _v2 = [_asterisk_2(_zw_1(_v4), _z_1(_v4))];
    return _saturate_1(
      _catenate_1([
        _plusSign_2(_dot_2(_v4, _kRedVec4), _dot_2(_v2, _kRedVec2)),
        _plusSign_2(_dot_2(_v4, _kGreenVec4), _dot_2(_v2, _kGreenVec2)),
        _plusSign_2(_dot_2(_v4, _kBlueVec4), _dot_2(_v2, _kBlueVec2)),
      ]),
    );
  }, ["self"]),
], [
  ["white"],
  ["alpha"],
  "eyA6YWxwaGEgfAoJCVJnYkNvbG91cihbMS4wLCAxLjAsIDEuMF0sIGFscGhhKQoJfQ==",
  sl.annotateFunction(function (_alpha) {
    /* Statements */
    return _RgbColour_2([1.0, 1.0, 1.0], _alpha);
  }, ["alpha"]),
]]);
_declareMethodList_3(["List"], "Colour", [[
  ["adobeRgbToXyz"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBbCgkJCTAuNTc2NzMwOSAgMC4xODU1NTQwICAwLjE4ODE4NTI7CgkJCTAuMjk3Mzc2OSAgMC42MjczNDkxICAwLjA3NTI3NDE7CgkJCTAuMDI3MDM0MyAgMC4wNzA2ODcyICAwLjk5MTEwODUKCQldOwoJCW0uZG90KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = [[0.5767309, 0.1855540, 0.1881852], [
      0.2973769,
      0.6273491,
      0.0752741,
    ], [0.0270343, 0.0706872, 0.9911085]];
    return _dot_2(_m, _self);
  }, ["self"]),
], [
  ["cmyToRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJMSAtIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(1n, _self);
  }, ["self"]),
], [
  ["greyscaleMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1heEVudHJ5ID0gc2VsZi5hYnMubWF4Lm1heDsKCQlzZWxmLmRlZXBDb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgbGV2ZWwgPSAobWF4RW50cnkgLSBlYWNoLmFicykgLyBtYXhFbnRyeTsKCQkJbGV2ZWwuZ3JleUxldmVsT3JUcmFuc3BhcmVudAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _maxEntry = _max_1(_max_1(_abs_1(_self)));
    return _deepCollect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _level = _solidus_2(
          _hyphenMinus_2(_maxEntry, _abs_1(_each)),
          _maxEntry,
        );
        return _greyLevelOrTransparent_1(_level);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["hslToHsv"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtoLCBzLCBsXSA9IHNlbGY7CgkJbGV0IHYgPSBsICsgKHMgKiBsLm1pbigxLjAgLSBsKSk7CgkJWwoJCQloLAoJCQkodiA9IDAuMCkuaWYgewoJCQkJMC4wCgkJCX0gewoJCQkJMi4wICogKDEuMCAtIChsIC8gdikpCgkJCX0sCgkJCXYKCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_self, 3n);
    let _h = _at_2(__SplVar4, 1n);
    let _s = _at_2(__SplVar4, 2n);
    let _l = _at_2(__SplVar4, 3n);
    let _v = _plusSign_2(
      _l,
      _asterisk_2(_s, _min_2(_l, _hyphenMinus_2(1.0, _l))),
    );
    return [
      _h,
      _if_3(
        _equalsSign_2(_v, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(2.0, _hyphenMinus_2(1.0, _solidus_2(_l, _v)));
        }, []),
      ),
      _v,
    ];
  }, ["self"]),
], [
  ["hslToRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtoVW5pdCwgcywgbF0gPSBzZWxmOwoJCWxldCBoID0gaFVuaXQgKiAzNjAuMDsKCQlsZXQgYSA9IHMgKiBsLm1pbigxIC0gbCk7CgkJWzAuMCA4LjAgNC4wXS5jb2xsZWN0IHsgOm4gfAoJCQlsZXQgayA9IChuICsgKGggLyAzMC4wKSkgJSAxMi4wOwoJCQlsIC0gKGEgKiAtMS4wLm1heChbayAtIDMuMCwgOS4wIC0gaywgMS4wXS5taW4pKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_self, 3n);
    let _hUnit = _at_2(__SplVar5, 1n);
    let _s = _at_2(__SplVar5, 2n);
    let _l = _at_2(__SplVar5, 3n);
    let _h = _asterisk_2(_hUnit, 360.0);
    let _a = _asterisk_2(_s, _min_2(_l, _hyphenMinus_2(1n, _l)));
    return _collect_2(
      [0.0, 8.0, 4.0],
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _k = _percentSign_2(_plusSign_2(_n, _solidus_2(_h, 30.0)), 12.0);
        return _hyphenMinus_2(
          _l,
          _asterisk_2(
            _a,
            _max_2(
              -1.0,
              _min_1([_hyphenMinus_2(_k, 3.0), _hyphenMinus_2(9.0, _k), 1.0]),
            ),
          ),
        );
      }, ["n"]),
    );
  }, ["self"]),
], [
  ["hsvToHsl"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtoLCBzLCB2XSA9IHNlbGY7CgkJbGV0IGwgPSB2ICogKDEuMCAtIChzIC8gMi4wKSk7CgkJWwoJCQloLAoJCQlbMC4wIDEuMF0uaW5jbHVkZXMobCkuaWYgewoJCQkJMC4wCgkJCX0gewoJCQkJKHYgLSBsKSAvIGwubWluKDEuMCAtIGwpCgkJCX0sCgkJCWwKCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_self, 3n);
    let _h = _at_2(__SplVar6, 1n);
    let _s = _at_2(__SplVar6, 2n);
    let _v = _at_2(__SplVar6, 3n);
    let _l = _asterisk_2(_v, _hyphenMinus_2(1.0, _solidus_2(_s, 2.0)));
    return [
      _h,
      _if_3(
        _includes_2([0.0, 1.0], _l),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _hyphenMinus_2(_v, _l),
            _min_2(_l, _hyphenMinus_2(1.0, _l)),
          );
        }, []),
      ),
      _l,
    ];
  }, ["self"]),
], [
  ["hsvToRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYudW5jaGVja2VkSHN2VG9SZ2IKCQl9IHsKCQkJc2VsZi5jb2xsZWN0KGhzdlRvUmdiLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedHsvToRgb_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _hsvToRgb_1);
      }, []),
    );
  }, ["self"]),
], [
  ["isValidHsl"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMC4wLCAxLjApLmFsbFRydWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allTrue_1(_isBetween_3(_self, 0.0, 1.0));
  }, ["self"]),
], [
  ["isValidHsv"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMC4wLCAxLjApLmFsbFRydWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allTrue_1(_isBetween_3(_self, 0.0, 1.0));
  }, ["self"]),
], [
  ["isValidRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMC4wLCAxLjApLmFsbFRydWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allTrue_1(_isBetween_3(_self, 0.0, 1.0));
  }, ["self"]),
], [
  ["isValidRgba"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMC4wLCAxLjApLmFsbFRydWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allTrue_1(_isBetween_3(_self, 0.0, 1.0));
  }, ["self"]),
], [
  ["jabToJch"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtsLCBhLCBiXSA9IHNlbGY7CgkJbGV0IFtjLCBoXSA9IFthLCBiXS50b1BvbGFyQ29vcmRpbmF0ZXM7CgkJW2wsIGMsIGgucmFkaWFuc1RvRGVncmVlcyAlIDM2MC4wXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_self, 3n);
    let _l = _at_2(__SplVar7, 1n);
    let _a = _at_2(__SplVar7, 2n);
    let _b = _at_2(__SplVar7, 3n);
    let __SplVar8 = _assertIsOfSize_2(_toPolarCoordinates_1([_a, _b]), 2n);
    let _c = _at_2(__SplVar8, 1n);
    let _h = _at_2(__SplVar8, 2n);
    return [_l, _c, _percentSign_2(_radiansToDegrees_1(_h), 360.0)];
  }, ["self"]),
], [
  ["jchToJab"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtqLCBjLCBoXSA9IHNlbGY7CgkJbGV0IGhSYWRpYW5zID0gaC5kZWdyZWU7CgkJbGV0IGEgPSBjICogaFJhZGlhbnMuY29zOwoJCWxldCBiID0gYyAqIGhSYWRpYW5zLnNpbjsKCQlbaiwgYSwgYl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_self, 3n);
    let _j = _at_2(__SplVar9, 1n);
    let _c = _at_2(__SplVar9, 2n);
    let _h = _at_2(__SplVar9, 3n);
    let _hRadians = _degree_1(_h);
    let _a = _asterisk_2(_c, _cos_1(_hRadians));
    let _b = _asterisk_2(_c, _sin_1(_hRadians));
    return [_j, _a, _b];
  }, ["self"]),
], [
  ["labToLch"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5qYWJUb0pjaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _jabToJch_1(_self);
  }, ["self"]),
], [
  ["labToXyz"],
  ["self", "reference"],
  "eyA6c2VsZiA6cmVmZXJlbmNlIHwKCQlsZXQgW2wsIGEsIGJdID0gc2VsZjsKCQlsZXQgW3J4LCByeSwgcnpdID0gcmVmZXJlbmNlOwoJCWxldCBkZWx0YSA9IDYuMCAvIDI5LjA7CgkJbGV0IGVwc2lsb24gPSBkZWx0YS5jdWJlOwoJCWxldCBrYXBwYSA9IDggLyBlcHNpbG9uOwoJCWxldCBmeSA9IChsICsgMTYuMCkgLyAxMTYuMDsKCQlsZXQgZnggPSAoYSAvIDUwMC4wKSArIGZ5OwoJCWxldCBmeiA9IGZ5IC0gKGIgLyAyMDAuMCk7CgkJbGV0IGZ4MyA9IGZ4LmN1YmU7CgkJbGV0IGZ6MyA9IGZ6LmN1YmU7CgkJbGV0IHggPSAoZngzID4gZXBzaWxvbikuaWYgeyBmeDMgfSB7ICgxMTYuMCAqIGZ4IC0gMTYuMCkgLyBrYXBwYSB9OwoJCWxldCB5ID0gKGwgPiAoa2FwcGEgKiBlcHNpbG9uKSkuaWYgeyAoKGwgKyAxNi4wKSAvIDExNi4wKS5jdWJlIH0geyBsIC8ga2FwcGEgfTsKCQlsZXQgeiA9IChmejMgPiBlcHNpbG9uKS5pZiB7IGZ6MyB9IHsgKDExNi4wICogZnogLSAxNi4wKSAvIGthcHBhIH07CgkJWwoJCQl4ICogcngsCgkJCXkgKiByeSwKCQkJeiAqIHJ6CgkJXSAvIDEwMC4wCgl9",
  sl.annotateFunction(function (_self, _reference) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_self, 3n);
    let _l = _at_2(__SplVar10, 1n);
    let _a = _at_2(__SplVar10, 2n);
    let _b = _at_2(__SplVar10, 3n);
    let __SplVar11 = _assertIsOfSize_2(_reference, 3n);
    let _rx = _at_2(__SplVar11, 1n);
    let _ry = _at_2(__SplVar11, 2n);
    let _rz = _at_2(__SplVar11, 3n);
    let _delta = _solidus_2(6.0, 29.0);
    let _epsilon = _cube_1(_delta);
    let _kappa = _solidus_2(8n, _epsilon);
    let _fy = _solidus_2(_plusSign_2(_l, 16.0), 116.0);
    let _fx = _plusSign_2(_solidus_2(_a, 500.0), _fy);
    let _fz = _hyphenMinus_2(_fy, _solidus_2(_b, 200.0));
    let _fx3 = _cube_1(_fx);
    let _fz3 = _cube_1(_fz);
    let _x = _if_3(
      _greaterThanSign_2(_fx3, _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        return _fx3;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _hyphenMinus_2(_asterisk_2(116.0, _fx), 16.0),
          _kappa,
        );
      }, []),
    );
    let _y = _if_3(
      _greaterThanSign_2(_l, _asterisk_2(_kappa, _epsilon)),
      sl.annotateFunction(function () {
        /* Statements */
        return _cube_1(_solidus_2(_plusSign_2(_l, 16.0), 116.0));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_l, _kappa);
      }, []),
    );
    let _z = _if_3(
      _greaterThanSign_2(_fz3, _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        return _fz3;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _hyphenMinus_2(_asterisk_2(116.0, _fz), 16.0),
          _kappa,
        );
      }, []),
    );
    return _solidus_2([
      _asterisk_2(_x, _rx),
      _asterisk_2(_y, _ry),
      _asterisk_2(_z, _rz),
    ], 100.0);
  }, ["self", "reference"]),
], [
  ["labToXyz"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGQ2NSA9IFs5NS4wNDg5LCAxMDAuMCwgMTA4Ljg4NDBdOwoJCXNlbGYubGFiVG9YeXooZDY1KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _d65 = [95.0489, 100.0, 108.8840];
    return _labToXyz_2(_self, _d65);
  }, ["self"]),
], [
  ["lchToLab"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5qY2hUb0phYgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _jchToJab_1(_self);
  }, ["self"]),
], [
  ["lchToLuv"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5qY2hUb0phYgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _jchToJab_1(_self);
  }, ["self"]),
], [
  ["luvToLch"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5qYWJUb0pjaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _jabToJch_1(_self);
  }, ["self"]),
], [
  ["luvToXyz"],
  ["self", "reference"],
  "eyA6c2VsZiA6cmVmZXJlbmNlIHwKCQlsZXQgW2wsIHUsIHZdID0gc2VsZjsKCQlsZXQgW3J4LCByeSwgcnpdID0gcmVmZXJlbmNlOwoJCWxldCBlcHNpbG9uID0gMjE2LjAgLyAyNDM4OS4wOwoJCWxldCBrYXBwYSA9IDI0Mzg5LjAgLyAyNy4wOwoJCWxldCB1MCA9ICg0LjAgKiByeCkgLyAocnggKyAoMTUuMCAqIHJ5KSArICgzLjAgKiByeikpOwoJCWxldCB2MCA9ICg5LjAgKiByeSkgLyAocnggKyAoMTUuMCAqIHJ5KSArICgzLjAgKiByeikpOwoJCWxldCB5ID0gKGwgPiAoa2FwcGEgKiBlcHNpbG9uKSkuaWYgeyAoKGwgKyAxNi4wKSAvIDExNi4wKSBeIDMuMCB9IHsgbCAvIGthcHBhIH07CgkJbGV0IGEgPSAobCA9IDAuMCkuaWYgeyAwLjAgfSB7ICgoKDUyLjAgKiBsKSAvICh1ICsgKDEzLjAgKiBsICogdTApKSkgLSAxLjApIC8gMy4wIH07CgkJbGV0IGIgPSAtNS4wICogeTsKCQlsZXQgYyA9IC0xLjAgLyAzLjA7CgkJbGV0IGQgPSAobCA9IDAuMCkuaWYgeyAwLjAgfSB7IHkgKiAoKCgzOS4wICogbCkgLyAodiArICgxMy4wICogbCAqIHYwKSkpIC0gNS4wKSB9OwoJCWxldCB4ID0gKGQgLSBiKSAvIChhIC0gYyk7CgkJbGV0IHogPSAoeCAqIGEpICsgYjsKCQlbeCB5IHpdCgl9",
  sl.annotateFunction(function (_self, _reference) {
    /* Statements */
    let __SplVar12 = _assertIsOfSize_2(_self, 3n);
    let _l = _at_2(__SplVar12, 1n);
    let _u = _at_2(__SplVar12, 2n);
    let _v = _at_2(__SplVar12, 3n);
    let __SplVar13 = _assertIsOfSize_2(_reference, 3n);
    let _rx = _at_2(__SplVar13, 1n);
    let _ry = _at_2(__SplVar13, 2n);
    let _rz = _at_2(__SplVar13, 3n);
    let _epsilon = _solidus_2(216.0, 24389.0);
    let _kappa = _solidus_2(24389.0, 27.0);
    let _u0 = _solidus_2(
      _asterisk_2(4.0, _rx),
      _plusSign_2(
        _plusSign_2(_rx, _asterisk_2(15.0, _ry)),
        _asterisk_2(3.0, _rz),
      ),
    );
    let _v0 = _solidus_2(
      _asterisk_2(9.0, _ry),
      _plusSign_2(
        _plusSign_2(_rx, _asterisk_2(15.0, _ry)),
        _asterisk_2(3.0, _rz),
      ),
    );
    let _y = _if_3(
      _greaterThanSign_2(_l, _asterisk_2(_kappa, _epsilon)),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(
          _solidus_2(_plusSign_2(_l, 16.0), 116.0),
          3.0,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_l, _kappa);
      }, []),
    );
    let _a = _if_3(
      _equalsSign_2(_l, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _hyphenMinus_2(
            _solidus_2(
              _asterisk_2(52.0, _l),
              _plusSign_2(_u, _asterisk_2(_asterisk_2(13.0, _l), _u0)),
            ),
            1.0,
          ),
          3.0,
        );
      }, []),
    );
    let _b = _asterisk_2(-5.0, _y);
    let _c = _solidus_2(-1.0, 3.0);
    let _d = _if_3(
      _equalsSign_2(_l, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _y,
          _hyphenMinus_2(
            _solidus_2(
              _asterisk_2(39.0, _l),
              _plusSign_2(_v, _asterisk_2(_asterisk_2(13.0, _l), _v0)),
            ),
            5.0,
          ),
        );
      }, []),
    );
    let _x = _solidus_2(_hyphenMinus_2(_d, _b), _hyphenMinus_2(_a, _c));
    let _z = _plusSign_2(_asterisk_2(_x, _a), _b);
    return [_x, _y, _z];
  }, ["self", "reference"]),
], [
  ["luvToXyz"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGQ2NSA9IFs5NS4wNDg5LCAxMDAuMCwgMTA4Ljg4NDBdOwoJCXNlbGYubHV2VG9YeXooZDY1KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _d65 = [95.0489, 100.0, 108.8840];
    return _luvToXyz_2(_self, _d65);
  }, ["self"]),
], [
  ["oklabToXyz"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxhYlRvTG1zID0gWwoJCQlbIDEuMCwgICAgICAgICAgIDAuMzk2MzM3NzkyMiwgIDAuMjE1ODAzNzU4MV0sCgkJCVsgMS4wLCAgICAgICAgICAtMC4xMDU1NjEzNDIzLCAtMC4wNjM4NTQxNzQ4XSwKCQkJWyAxLjAsICAgICAgICAgIC0wLjA4OTQ4NDE4MjEsIC0xLjI5MTQ4NTUzNzldCgkJXTsKCQlsZXQgbG1zVG9YeXogPSBbCgkJCVsgMS4yMjcwMTM4NTExLCAtMC41NTc3OTk5ODA3LCAgMC4yODEyNTYxNDkwXSwKCQkJWy0wLjA0MDU4MDE3ODQsICAxLjExMjI1Njg2OTYsIC0wLjA3MTY3NjY3ODddLAoJCQlbLTAuMDc2MzgxMjg0NSwgLTAuNDIxNDgxOTc4NCwgIDEuNTg2MTYzMjIwNF0KCQldOwoJCWxldCBsbXMgPSBsYWJUb0xtcy5kb3Qoc2VsZik7CgkJbG1zVG9YeXouZG90KGxtcy5jdWJlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _labToLms = [[1.0, 0.3963377922, 0.2158037581], [
      1.0,
      -0.1055613423,
      -0.0638541748,
    ], [1.0, -0.0894841821, -1.2914855379]];
    let _lmsToXyz = [[1.2270138511, -0.5577999807, 0.2812561490], [
      -0.0405801784,
      1.1122568696,
      -0.0716766787,
    ], [-0.0763812845, -0.4214819784, 1.5861632204]];
    let _lms = _dot_2(_labToLms, _self);
    return _dot_2(_lmsToXyz, _cube_1(_lms));
  }, ["self"]),
], [
  ["quilezGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGY7CgkJeyA6dCB8CgkJCWEgKyAoYiAqICgyLjAucGkgKiAoKGMgKiB0KSArIGQpKS5jb3MpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar14 = _assertIsOfSize_2(_self, 4n);
    let _a = _at_2(__SplVar14, 1n);
    let _b = _at_2(__SplVar14, 2n);
    let _c = _at_2(__SplVar14, 3n);
    let _d = _at_2(__SplVar14, 4n);
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _plusSign_2(
        _a,
        _asterisk_2(
          _b,
          _cos_1(_asterisk_2(_pi_1(2.0), _plusSign_2(_asterisk_2(_c, _t), _d))),
        ),
      );
    }, ["t"]);
  }, ["self"]),
], [
  ["rgbToHsl"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZ2JUb0hzdi5oc3ZUb0hzbAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hsvToHsl_1(_rgbToHsv_1(_self));
  }, ["self"]),
], [
  ["rgbToHsv"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYudW5jaGVja2VkUmdiVG9Ic3YKCQl9IHsKCQkJc2VsZi5jb2xsZWN0KHJnYlRvSHN2LzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedRgbToHsv_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _rgbToHsv_1);
      }, []),
    );
  }, ["self"]),
], [
  ["rgbToXyz"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBbCgkJCVswLjQxMjQsIDAuMzU3NiwgMC4xODA1XSwKCQkJWzAuMjEyNiwgMC43MTUyLCAwLjA3MjJdLAoJCQlbMC4wMTkzLCAwLjExOTIsIDAuOTUwNV0KCQldOwoJCW0uZG90KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [
      0.0193,
      0.1192,
      0.9505,
    ]];
    return _dot_2(_m, _self);
  }, ["self"]),
], [
  ["rybToRgb"],
  ["ryb", "colourTable"],
  "eyA6cnliIDpjb2xvdXJUYWJsZSB8CgkJbGV0IFtyLCB5LCBiXSA9IHJ5YjsKCQlbMSAyIDNdLmNvbGxlY3QgeyA6aSB8CgkJCVsKCQkJCWNvbG91clRhYmxlWyd3aGl0ZSddW2ldICogKDEuMCAtIHIpICogKDEuMCAtIGIpICogKDEuMCAtIHkpLAoJCQkJY29sb3VyVGFibGVbJ3JlZCddW2ldICogciAqICgxLjAgLSBiKSAqICgxLjAgLSB5KSwKCQkJCWNvbG91clRhYmxlWydibHVlJ11baV0gKiAoMS4wIC0gcikgKiBiICogKDEuMCAtIHkpLAoJCQkJY29sb3VyVGFibGVbJ3Zpb2xldCddW2ldICogciAqIGIgKiAoMS4wIC0geSksCgkJCQljb2xvdXJUYWJsZVsneWVsbG93J11baV0gKiAoMS4wIC0gcikgKiAoMS4wIC0gYikgKiB5LAoJCQkJY29sb3VyVGFibGVbJ29yYW5nZSddW2ldICogciAqICgxLjAgLSBiKSAqIHksCgkJCQljb2xvdXJUYWJsZVsnZ3JlZW4nXVtpXSAqICgxLjAgLSByKSAqIGIgKiB5LAoJCQkJY29sb3VyVGFibGVbJ2JsYWNrJ11baV0gKiByICogYiAqIHkKCQkJXS5zdW0KCQl9Cgl9",
  sl.annotateFunction(function (_ryb, _colourTable) {
    /* Statements */
    let __SplVar15 = _assertIsOfSize_2(_ryb, 3n);
    let _r = _at_2(__SplVar15, 1n);
    let _y = _at_2(__SplVar15, 2n);
    let _b = _at_2(__SplVar15, 3n);
    return _collect_2(
      [1n, 2n, 3n],
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _sum_1([
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(
                _at_2(_at_2(_colourTable, "white"), _i),
                _hyphenMinus_2(1.0, _r),
              ),
              _hyphenMinus_2(1.0, _b),
            ),
            _hyphenMinus_2(1.0, _y),
          ),
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(_at_2(_at_2(_colourTable, "red"), _i), _r),
              _hyphenMinus_2(1.0, _b),
            ),
            _hyphenMinus_2(1.0, _y),
          ),
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(
                _at_2(_at_2(_colourTable, "blue"), _i),
                _hyphenMinus_2(1.0, _r),
              ),
              _b,
            ),
            _hyphenMinus_2(1.0, _y),
          ),
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(_at_2(_at_2(_colourTable, "violet"), _i), _r),
              _b,
            ),
            _hyphenMinus_2(1.0, _y),
          ),
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(
                _at_2(_at_2(_colourTable, "yellow"), _i),
                _hyphenMinus_2(1.0, _r),
              ),
              _hyphenMinus_2(1.0, _b),
            ),
            _y,
          ),
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(_at_2(_at_2(_colourTable, "orange"), _i), _r),
              _hyphenMinus_2(1.0, _b),
            ),
            _y,
          ),
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(
                _at_2(_at_2(_colourTable, "green"), _i),
                _hyphenMinus_2(1.0, _r),
              ),
              _b,
            ),
            _y,
          ),
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(_at_2(_at_2(_colourTable, "black"), _i), _r),
              _b,
            ),
            _y,
          ),
        ]);
      }, ["i"]),
    );
  }, ["ryb", "colourTable"]),
], [
  ["rybToRgb"],
  ["ryb"],
  "eyA6cnliIHwKCQlyeWJUb1JnYihyeWIsIHN5c3RlbS5yeWJDb2xvdXJUYWJsZSkKCX0=",
  sl.annotateFunction(function (_ryb) {
    /* Statements */
    return _rybToRgb_2(_ryb, _rybColourTable_1(_system));
  }, ["ryb"]),
], [
  ["saturate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jbGlwCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _clip_1(_self);
  }, ["self"]),
], [
  ["srgbDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYudW5jaGVja2VkU3JnYkRlY29kZQoJCX0gewoJCQlzZWxmLmNvbGxlY3Qoc3JnYkRlY29kZS8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedSrgbDecode_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _srgbDecode_1);
      }, []),
    );
  }, ["self"]),
], [
  ["srgbEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYudW5jaGVja2VkU3JnYkVuY29kZQoJCX0gewoJCQlzZWxmLmNvbGxlY3Qoc3JnYkVuY29kZS8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedSrgbEncode_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _srgbEncode_1);
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedHsvToRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtodWUsIHNhdHVyYXRpb24sIGJyaWdodG5lc3NdID0gRmxvYXQoc2VsZik7CgkJbGV0IHMgPSBzYXR1cmF0aW9uLm1pbigxLjApLm1heCgwLjApOwoJCWxldCB2ID0gYnJpZ2h0bmVzcy5taW4oMS4wKS5tYXgoMC4wKTsKCQlsZXQgaCA9IChodWUgKiAzNjAuMCkgJSAzNjAuMDsKCQlsZXQgaSA9IGggLy8gNjAuMDsKCQlsZXQgZiA9IChoICUgNjAuMCkgLyA2MC4wOwoJCWxldCBwID0gKDEuMCAtIHMpICogdjsKCQlsZXQgcSA9ICgxLjAgLSAocyAqIGYpKSAqIHY7CgkJbGV0IHQgPSAoMS4wIC0gKHMgKiAoMS4wIC0gZikpKSAqIHY7CgkJaS5jYXNlT2YoCgkJCVsKCQkJCTBMIC0+IHsgW3YsIHQsIHBdIH0sCgkJCQkxTCAtPiB7IFtxLCB2LCBwXSB9LAoJCQkJMkwgLT4geyBbcCwgdiwgdF0gfSwKCQkJCTNMIC0+IHsgW3AsIHEsIHZdIH0sCgkJCQk0TCAtPiB7IFt0LCBwLCB2XSB9LAoJCQkJNUwgLT4geyBbdiwgcCwgcV0gfQoJCQldCgkJKSB7CgkJCXNlbGYudW5pbXBsZW1lbnRlZENhc2UoJ2hzdlRvUmdiJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar16 = _assertIsOfSize_2(_Float_1(_self), 3n);
    let _hue = _at_2(__SplVar16, 1n);
    let _saturation = _at_2(__SplVar16, 2n);
    let _brightness = _at_2(__SplVar16, 3n);
    let _s = _max_2(_min_2(_saturation, 1.0), 0.0);
    let _v = _max_2(_min_2(_brightness, 1.0), 0.0);
    let _h = _percentSign_2(_asterisk_2(_hue, 360.0), 360.0);
    let _i = _solidusSolidus_2(_h, 60.0);
    let _f = _solidus_2(_percentSign_2(_h, 60.0), 60.0);
    let _p = _asterisk_2(_hyphenMinus_2(1.0, _s), _v);
    let _q = _asterisk_2(_hyphenMinus_2(1.0, _asterisk_2(_s, _f)), _v);
    let _t = _asterisk_2(
      _hyphenMinus_2(1.0, _asterisk_2(_s, _hyphenMinus_2(1.0, _f))),
      _v,
    );
    return _caseOf_3(
      _i,
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return [_v, _t, _p];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return [_q, _v, _p];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return [_p, _v, _t];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return [_p, _q, _v];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          4n,
          sl.annotateFunction(function () {
            /* Statements */
            return [_t, _p, _v];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          5n,
          sl.annotateFunction(function () {
            /* Statements */
            return [_v, _p, _q];
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "hsvToRgb");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedRgbToHsv"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCBnLCBiXSA9IEZsb2F0KHNlbGYpOwoJCWxldCB2ID0gW3IgZyBiXS5tYXg7CgkJbGV0IGMgPSB2IC0gW3IgZyBiXS5taW47CgkJbGV0IHMgPSAodiA9IDAuMCkuaWYgeyAwLjAgfSB7IGMgLyB2IH07CgkJbGV0IGggPSAoYyA9IDAuMCkuaWYgewoJCQkwLjAKCQl9IHsKCQkJKHYgPSByKS5pZiB7CgkJCQk2MC4wICogKChnIC0gYikgLyBjICUgNi4wKQoJCQl9IHsKCQkJCSh2ID0gZykuaWYgewoJCQkJCTYwLjAgKiAoKGIgLSByKSAvIGMgKyAyLjApCgkJCQl9IHsKCQkJCQk2MC4wICogKChyIC0gZykgLyBjICsgNC4wKQoJCQkJfQoJCQl9CgkJfTsKCQlbaCAvIDM2MC4wLCBzLCB2XQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar17 = _assertIsOfSize_2(_Float_1(_self), 3n);
    let _r = _at_2(__SplVar17, 1n);
    let _g = _at_2(__SplVar17, 2n);
    let _b = _at_2(__SplVar17, 3n);
    let _v = _max_1([_r, _g, _b]);
    let _c = _hyphenMinus_2(_v, _min_1([_r, _g, _b]));
    let _s = _if_3(
      _equalsSign_2(_v, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_c, _v);
      }, []),
    );
    let _h = _if_3(
      _equalsSign_2(_c, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_v, _r),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              60.0,
              _percentSign_2(_solidus_2(_hyphenMinus_2(_g, _b), _c), 6.0),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_v, _g),
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  60.0,
                  _plusSign_2(_solidus_2(_hyphenMinus_2(_b, _r), _c), 2.0),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  60.0,
                  _plusSign_2(_solidus_2(_hyphenMinus_2(_r, _g), _c), 4.0),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
    return [_solidus_2(_h, 360.0), _s, _v];
  }, ["self"]),
], [
  ["uncheckedSrgbDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNyZ2JEZWNvZGUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _srgbDecode_1);
  }, ["self"]),
], [
  ["uncheckedSrgbEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNyZ2JFbmNvZGUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _srgbEncode_1);
  }, ["self"]),
], [
  ["xyyToXyz"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5MSwgeTJdID0gc2VsZjsKCQkoeTEgPSAwLjApLmlmIHsKCQkJWzAuMCAwLjAgMC4wXQoJCX0gewoJCQlbCgkJCQkoeCAqIHkyKSAvIHkxLAoJCQkJeTIsCgkJCQkoKDEuMCAtIHggLSB5MSkgKiB5MikgLyB5MQoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar18 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar18, 1n);
    let _y1 = _at_2(__SplVar18, 2n);
    let _y2 = _at_2(__SplVar18, 3n);
    return _if_3(
      _equalsSign_2(_y1, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return [0.0, 0.0, 0.0];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [
          _solidus_2(_asterisk_2(_x, _y2), _y1),
          _y2,
          _solidus_2(
            _asterisk_2(_hyphenMinus_2(_hyphenMinus_2(1.0, _x), _y1), _y2),
            _y1,
          ),
        ];
      }, []),
    );
  }, ["self"]),
], [
  ["xyzToAdobeRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBbCgkJCSsyLjA0MTM2OTAgLTAuNTY0OTQ2NCAtMC4zNDQ2OTQ0OwoJCQktMC45NjkyNjYwICsxLjg3NjAxMDggKzAuMDQxNTU2MDsKCQkJKzAuMDEzNDQ3NCAtMC4xMTgzODk3ICsxLjAxNTQwOTYKCQldOwoJCW0uZG90KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = [[+2.0413690, -0.5649464, -0.3446944], [
      -0.9692660,
      +1.8760108,
      +0.0415560,
    ], [+0.0134474, -0.1183897, +1.0154096]];
    return _dot_2(_m, _self);
  }, ["self"]),
], [
  ["xyzToLab"],
  ["self", "reference"],
  "eyA6c2VsZiA6cmVmZXJlbmNlIHwKCQlsZXQgW3gsIHksIHpdID0gc2VsZjsKCQlsZXQgW3J4LCByeSwgcnpdID0gcmVmZXJlbmNlOwoJCWxldCBkZWx0YSA9IDYuMCAvIDI5LjA7CgkJbGV0IGVwc2lsb24gPSBkZWx0YS5jdWJlOwoJCWxldCBrYXBwYSA9IDguMCAvIGVwc2lsb247CgkJbGV0IGYgPSB7IDp0dSB8CgkJCWxldCB0ID0gdHUgKiAxMDAuMDsKCQkJKHQgPiBlcHNpbG9uKS5pZiB7CgkJCQl0LmN1YmVSb290CgkJCX0gewoJCQkJKChrYXBwYSAqIHQpICsgMTYuMCkgLyAxMTYuMAoJCQl9CgkJfTsKCQlsZXQgZlggPSBmKHggLyByeCk7CgkJbGV0IGZZID0gZih5IC8gcnkpOwoJCWxldCBmWiA9IGYoeiAvIHJ6KTsKCQlbCgkJCSgxMTYuMCAqIGZZKSAtIDE2LjAsCgkJCTUwMC4wICogKGZYIC0gZlkpLAoJCQkyMDAuMCAqIChmWSAtIGZaKQoJCV0KCX0=",
  sl.annotateFunction(function (_self, _reference) {
    /* Statements */
    let __SplVar19 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar19, 1n);
    let _y = _at_2(__SplVar19, 2n);
    let _z = _at_2(__SplVar19, 3n);
    let __SplVar20 = _assertIsOfSize_2(_reference, 3n);
    let _rx = _at_2(__SplVar20, 1n);
    let _ry = _at_2(__SplVar20, 2n);
    let _rz = _at_2(__SplVar20, 3n);
    let _delta = _solidus_2(6.0, 29.0);
    let _epsilon = _cube_1(_delta);
    let _kappa = _solidus_2(8.0, _epsilon);
    let _f_1 = sl.annotateFunction(function (_tu) {
      /* Statements */
      let _t = _asterisk_2(_tu, 100.0);
      return _if_3(
        _greaterThanSign_2(_t, _epsilon),
        sl.annotateFunction(function () {
          /* Statements */
          return _cubeRoot_1(_t);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_plusSign_2(_asterisk_2(_kappa, _t), 16.0), 116.0);
        }, []),
      );
    }, ["tu"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    let _fX = _f_1(_solidus_2(_x, _rx));
    let _fY = _f_1(_solidus_2(_y, _ry));
    let _fZ = _f_1(_solidus_2(_z, _rz));
    return [
      _hyphenMinus_2(_asterisk_2(116.0, _fY), 16.0),
      _asterisk_2(500.0, _hyphenMinus_2(_fX, _fY)),
      _asterisk_2(200.0, _hyphenMinus_2(_fY, _fZ)),
    ];
  }, ["self", "reference"]),
], [
  ["xyzToLab"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGQ2NSA9IFs5NS4wNDg5LCAxMDAuMCwgMTA4Ljg4NDBdOwoJCXNlbGYueHl6VG9MYWIoZDY1KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _d65 = [95.0489, 100.0, 108.8840];
    return _xyzToLab_2(_self, _d65);
  }, ["self"]),
], [
  ["xyzToLuv"],
  ["self", "reference"],
  "eyA6c2VsZiA6cmVmZXJlbmNlIHwKCQkoc2VsZiA9IFswLjAgMC4wIDAuMF0pLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlsZXQgW3gsIHksIHpdID0gc2VsZjsKCQkJbGV0IFtyeCwgcnksIHJ6XSA9IHJlZmVyZW5jZTsKCQkJbGV0IGVwc2lsb24gPSAyMTYuMCAvIDI0Mzg5LjA7CgkJCWxldCBrYXBwYSA9IDI0Mzg5LjAgLyAyNy4wOwoJCQlsZXQgeXIgPSAoeSAvIHJ5KSAqIDEwMC4wOwoJCQlsZXQgeHl6ID0geCArICgxNS4wICogeSkgKyAoMy4wICogeik7CgkJCWxldCByeHJ5cnogPSByeCArICgxNS4wICogcnkpICsgKDMuMCAqIHJ6KTsKCQkJbGV0IHUxID0gKDQuMCAqIHgpIC8geHl6OwoJCQlsZXQgdjEgPSAoOS4wICogeSkgLyB4eXo7CgkJCWxldCB1ciA9ICg0LjAgKiByeCkgLyByeHJ5cno7CgkJCWxldCB2ciA9ICg5LjAgKiByeSkgLyByeHJ5cno7CgkJCWxldCBsID0gKHlyID4gZXBzaWxvbikuaWYgewoJCQkJKDExNi4wICogeXIuY3ViZVJvb3QpIC0gMTYuMAoJCQl9IHsKCQkJCWthcHBhICogeXIKCQkJfTsKCQkJbGV0IHUgPSAxMy4wICogbCAqICh1MSAtIHVyKTsKCQkJbGV0IHYgPSAxMy4wICogbCAqICh2MSAtIHZyKTsKCQkJW2wsIHUsIHZdCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _reference) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, [0.0, 0.0, 0.0]),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar21 = _assertIsOfSize_2(_self, 3n);
        let _x = _at_2(__SplVar21, 1n);
        let _y = _at_2(__SplVar21, 2n);
        let _z = _at_2(__SplVar21, 3n);
        let __SplVar22 = _assertIsOfSize_2(_reference, 3n);
        let _rx = _at_2(__SplVar22, 1n);
        let _ry = _at_2(__SplVar22, 2n);
        let _rz = _at_2(__SplVar22, 3n);
        let _epsilon = _solidus_2(216.0, 24389.0);
        let _kappa = _solidus_2(24389.0, 27.0);
        let _yr = _asterisk_2(_solidus_2(_y, _ry), 100.0);
        let _xyz = _plusSign_2(
          _plusSign_2(_x, _asterisk_2(15.0, _y)),
          _asterisk_2(3.0, _z),
        );
        let _rxryrz = _plusSign_2(
          _plusSign_2(_rx, _asterisk_2(15.0, _ry)),
          _asterisk_2(3.0, _rz),
        );
        let _u1 = _solidus_2(_asterisk_2(4.0, _x), _xyz);
        let _v1 = _solidus_2(_asterisk_2(9.0, _y), _xyz);
        let _ur = _solidus_2(_asterisk_2(4.0, _rx), _rxryrz);
        let _vr = _solidus_2(_asterisk_2(9.0, _ry), _rxryrz);
        let _l = _if_3(
          _greaterThanSign_2(_yr, _epsilon),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_asterisk_2(116.0, _cubeRoot_1(_yr)), 16.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(_kappa, _yr);
          }, []),
        );
        let _u = _asterisk_2(_asterisk_2(13.0, _l), _hyphenMinus_2(_u1, _ur));
        let _v = _asterisk_2(_asterisk_2(13.0, _l), _hyphenMinus_2(_v1, _vr));
        return [_l, _u, _v];
      }, []),
    );
  }, ["self", "reference"]),
], [
  ["xyzToLuv"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGQ2NSA9IFs5NS4wNDg5LCAxMDAuMCwgMTA4Ljg4NDBdOwoJCXNlbGYueHl6VG9MdXYoZDY1KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _d65 = [95.0489, 100.0, 108.8840];
    return _xyzToLuv_2(_self, _d65);
  }, ["self"]),
], [
  ["xyzToOklab"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHh5elRvTG1zID0gWwoJCQlbMC44MTg5MzMwMTAxLCAgMC4zNjE4NjY3NDI0LCAtMC4xMjg4NTk3MTM3XSwKCQkJWzAuMDMyOTg0NTQzNiwgIDAuOTI5MzExODcxNSwgIDAuMDM2MTQ1NjM4N10sCgkJCVswLjA0ODIwMDMwMTgsICAwLjI2NDM2NjI2OTEsICAwLjYzMzg1MTcwNzBdCgkJXTsKCQlsZXQgbG1zVG9MYWIgPSBbCgkJCVswLjIxMDQ1NDI1NTMsICAwLjc5MzYxNzc4NTAsIC0wLjAwNDA3MjA0NjhdLAoJCQlbMS45Nzc5OTg0OTUxLCAtMi40Mjg1OTIyMDUwLCAgMC40NTA1OTM3MDk5XSwKCQkJWzAuMDI1OTA0MDM3MSwgIDAuNzgyNzcxNzY2MiwgLTAuODA4Njc1NzY2MF0KCQldOwoJCWxldCBsbXMgPSB4eXpUb0xtcy5kb3Qoc2VsZik7CgkJbG1zVG9MYWIuZG90KGxtcy5jdWJlUm9vdCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _xyzToLms = [[0.8189330101, 0.3618667424, -0.1288597137], [
      0.0329845436,
      0.9293118715,
      0.0361456387,
    ], [0.0482003018, 0.2643662691, 0.6338517070]];
    let _lmsToLab = [[0.2104542553, 0.7936177850, -0.0040720468], [
      1.9779984951,
      -2.4285922050,
      0.4505937099,
    ], [0.0259040371, 0.7827717662, -0.8086757660]];
    let _lms = _dot_2(_xyzToLms, _self);
    return _dot_2(_lmsToLab, _cubeRoot_1(_lms));
  }, ["self"]),
], [
  ["xyzToRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBbCgkJCVsgMy4yNDA2MjU1LCAtMS41MzcyMDgwLCAtMC40OTg2Mjg2XSwKCQkJWy0wLjk2ODkzMDcsICAxLjg3NTc1NjEsICAwLjA0MTUxNzVdLAoJCQlbIDAuMDU1NzEwMSwgLTAuMjA0MDIxMSwgIDEuMDU2OTk1OV0KCQldOwoJCW0uZG90KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = [[3.2406255, -1.5372080, -0.4986286], [
      -0.9689307,
      1.8757561,
      0.0415175,
    ], [0.0557101, -0.2040211, 1.0569959]];
    return _dot_2(_m, _self);
  }, ["self"]),
], [
  ["xyzToXyy"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5LCB6XSA9IHNlbGY7CgkJbGV0IG4gPSB4ICsgeSArIHo7CgkJKG4gPSAwLjApLmlmIHsKCQkJWzEuMCAxLjAgMS4wXQoJCX0gewoJCQlsZXQgbSA9IDEuMCAvIG47CgkJCVt4ICogbSwgeSAqIG0sIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar23 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar23, 1n);
    let _y = _at_2(__SplVar23, 2n);
    let _z = _at_2(__SplVar23, 3n);
    let _n = _plusSign_2(_plusSign_2(_x, _y), _z);
    return _if_3(
      _equalsSign_2(_n, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return [1.0, 1.0, 1.0];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidus_2(1.0, _n);
        return [_asterisk_2(_x, _m), _asterisk_2(_y, _m), _y];
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Colour", [[
  ["isHexTriplet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZWdpbnNXaXRoKCcjJykgJiB7CgkJCXNlbGYuc2l6ZSA9IDdMIHwgewoJCQkJc2VsZi5zaXplID0gOUwKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _beginsWith_2(_self, "#"),
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _equalsSign_2(_size_1(_self), 7n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_size_1(_self), 9n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isRgbTriplet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZWdpbnNXaXRoKCdyZ2IoJykgJiB7CgkJCXNlbGYuZW5kc1dpdGgoJyknKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _beginsWith_2(_self, "rgb("),
      sl.annotateFunction(function () {
        /* Statements */
        return _endsWith_2(_self, ")");
      }, []),
    );
  }, ["self"]),
], [
  ["namedColour"],
  ["catalogueName", "colourName"],
  "eyA6Y2F0YWxvZ3VlTmFtZSA6Y29sb3VyTmFtZSB8CgkJY29sb3VyTmFtZS5pc0xpc3QuaWYgewoJCQljb2xvdXJOYW1lLmNvbGxlY3QgeyA6aSB8CgkJCQluYW1lZENvbG91cihjYXRhbG9ndWVOYW1lLCBpKQoJCQl9CgkJfSB7CgkJCWNhdGFsb2d1ZU5hbWUuY2FzZU9mKAoJCQkJWwoJCQkJCSdDcmF5b2xhJyAtPiB7CgkJCQkJCXN5c3RlbQoJCQkJCQkuY3JheW9sYUNvbG91ckNhdGFsb2d1ZQoJCQkJCQkuYXQoY29sb3VyTmFtZSkKCQkJCQkJLkNvbG91cgoJCQkJCX0sCgkJCQkJJ05jcycgLT4gewoJCQkJCQlzeXN0ZW0KCQkJCQkJLm5jc0NvbG91ckNhdGFsb2d1ZQoJCQkJCQkuYXQoY29sb3VyTmFtZSkKCQkJCQkJLkNvbG91cgoJCQkJCX0sCgkJCQkJJ1N2ZycgLT4gewoJCQkJCQlzeXN0ZW0KCQkJCQkJLnN2Z0NvbG91ckNhdGFsb2d1ZQoJCQkJCQkuYXQoY29sb3VyTmFtZS50b0xvd2VyQ2FzZSkKCQkJCQkJLkNvbG91cgoJCQkJCX0KCQkJCV0KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_catalogueName, _colourName) {
    /* Statements */
    return _if_3(
      _isList_1(_colourName),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _colourName,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _namedColour_2(_catalogueName, _i);
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_2(_catalogueName, [
          _hyphenMinusGreaterThanSign_2(
            "Crayola",
            sl.annotateFunction(function () {
              /* Statements */
              return _Colour_1(
                _at_2(_crayolaColourCatalogue_1(_system), _colourName),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Ncs",
            sl.annotateFunction(function () {
              /* Statements */
              return _Colour_1(
                _at_2(_ncsColourCatalogue_1(_system), _colourName),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Svg",
            sl.annotateFunction(function () {
              /* Statements */
              return _Colour_1(
                _at_2(
                  _svgColourCatalogue_1(_system),
                  _toLowerCase_1(_colourName),
                ),
              );
            }, []),
          ),
        ]);
      }, []),
    );
  }, ["catalogueName", "colourName"]),
], [
  ["namedColour"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNsdWRlcygnLycpLmlmIHsKCQkJbGV0IFtjYXRhbG9ndWVOYW1lLCBjb2xvdXJOYW1lXSA9IHNlbGYuc3BsaXRPbignLycpOwoJCQluYW1lZENvbG91cihjYXRhbG9ndWVOYW1lLCBjb2xvdXJOYW1lKQoJCX0gewoJCQlzZWxmLmVycm9yKCduYW1lZENvbG91cicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _includes_2(_self, "/"),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar24 = _assertIsOfSize_2(_splitOn_2(_self, "/"), 2n);
        let _catalogueName = _at_2(__SplVar24, 1n);
        let _colourName = _at_2(__SplVar24, 2n);
        return _namedColour_2(_catalogueName, _colourName);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedColour");
      }, []),
    );
  }, ["self"]),
], [
  ["parseHexColour"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUhleFRyaXBsZXQuQ29sb3VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Colour_1(_parseHexTriplet_1(_self));
  }, ["self"]),
], [
  ["parseHexTriplet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJc2VsZi5pc0hleFRyaXBsZXQuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+cGFyc2VIZXhUcmlwbGV0OiBub3QgaGV4IHRyaXBsZXQnKQoJCX07CgkJKAoJCQlrID0gN0wgfCB7CgkJCQlrID0gOUwKCQkJfQoJCSkuaWYgewoJCQlsZXQgciA9IHNlbGYuY29weUZyb21UbygyTCwgM0wpOwoJCQlsZXQgZyA9IHNlbGYuY29weUZyb21Ubyg0TCwgNUwpOwoJCQlsZXQgYiA9IHNlbGYuY29weUZyb21Ubyg2TCwgN0wpOwoJCQlsZXQgZiA9IHsgOnggfAoJCQkJeC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCWVhY2gucGFyc2VTbWFsbEludGVnZXIoMTZMKSAvIDI1NS4wCgkJCQl9CgkJCX07CgkJCShrID0gOUwpLmlmIHsKCQkJCWxldCBhID0gc2VsZi5jb3B5RnJvbVRvKDhMLCA5TCk7CgkJCQlmKFtyLCBnLCBiLCBhXSkKCQkJfSB7CgkJCQlmKFtyLCBnLCBiXSkKCQkJfQoJCX0gewoJCQlzZWxmLmVycm9yKCdwYXJzZUhleFRyaXBsZXQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _size_1(_self);
    _ifFalse_2(
      _isHexTriplet_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseHexTriplet: not hex triplet");
      }, []),
    );
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_k, 7n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_k, 9n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _copyFromTo_3(_self, 2n, 3n);
        let _g = _copyFromTo_3(_self, 4n, 5n);
        let _b = _copyFromTo_3(_self, 6n, 7n);
        let _f_1 = sl.annotateFunction(function (_x) {
          /* Statements */
          return _collect_2(
            _x,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _solidus_2(_parseSmallInteger_2(_each, 16n), 255.0);
            }, ["each"]),
          );
        }, ["x"]);
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        return _if_3(
          _equalsSign_2(_k, 9n),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _copyFromTo_3(_self, 8n, 9n);
            return _f_1([_r, _g, _b, _a]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _f_1([_r, _g, _b]);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseHexTriplet");
      }, []),
    );
  }, ["self"]),
], [
  ["parseRgbColour"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZVJnYlRyaXBsZXQuQ29sb3VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Colour_1(_parseRgbTriplet_1(_self));
  }, ["self"]),
], [
  ["parseRgbTriplet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1JnYlRyaXBsZXQuaWYgewoJCQlsZXQgYyA9IHNlbGYuY29weUZyb21Ubyg1TCwgc2VsZi5zaXplIC0gMUwpLnNwbGl0T24oJywnKTsKCQkJYy5zaXplLmlzQmV0d2VlbigzTCwgNEwpLmlmIHsKCQkJCWMuY29sbGVjdCB7IDplYWNoIHwKCQkJCQllYWNoLnBhcnNlU21hbGxJbnRlZ2VyKDEwTCkgLyAyNTUuMAoJCQkJfQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+cGFyc2VSZ2JUcmlwbGV0OiBpbnZhbGlkIHRyaXBsZXQnKQoJCQl9CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+cGFyc2VSZ2JUcmlwbGV0OiBub3QgUmdiIHRyaXBsZXQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isRgbTriplet_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _splitOn_2(
          _copyFromTo_3(_self, 5n, _hyphenMinus_2(_size_1(_self), 1n)),
          ",",
        );
        return _if_3(
          _isBetween_3(_size_1(_c), 3n, 4n),
          sl.annotateFunction(function () {
            /* Statements */
            return _collect_2(
              _c,
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _solidus_2(_parseSmallInteger_2(_each, 10n), 255.0);
              }, ["each"]),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "String>>parseRgbTriplet: invalid triplet");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseRgbTriplet: not Rgb triplet");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Nil"], "Colour", [[
  ["Colour"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlSZ2JDb2xvdXIoWzAuMCwgMC4wLCAwLjBdLCAwLjApCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _RgbColour_2([0.0, 0.0, 0.0], 0.0);
  }, ["unused"]),
]]);
_declareMethodList_3(["List"], "Colour", [[
  ["namedColour"],
  ["k", "c"],
  "eyA6ayA6YyB8CgkJay5jb2xsZWN0IHsgOmkgfAoJCQlpLm5hbWVkQ29sb3VyKGMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_k, _c) {
    /* Statements */
    return _collect_2(
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _namedColour_2(_i, _c);
      }, ["i"]),
    );
  }, ["k", "c"]),
]]);
_declareMethodList_3(["List"], "Colour", [[
  ["adobeRgbDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFkb2JlUmdiRGVjb2RlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _adobeRgbDecode_1);
  }, ["self"]),
], [
  ["adobeRgbEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFkb2JlUmdiRW5jb2RlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _adobeRgbEncode_1);
  }, ["self"]),
], [
  ["chroma"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guY2hyb21hKG1ldGhvZCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _chroma_2(_each, _method);
      }, ["each"]),
    );
  }, ["self", "method"]),
], [
  ["hsl"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGhzbC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _hsl_1);
  }, ["self"]),
], [
  ["hsv"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGhzdi8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _hsv_1);
  }, ["self"]),
], [
  ["hue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGh1ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _hue_1);
  }, ["self"]),
], [
  ["namedColour"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG5hbWVkQ29sb3VyLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _namedColour_1);
  }, ["self"]),
], [
  ["rgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJnYi8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _rgb_1);
  }, ["self"]),
], [
  ["rgba"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJnYmEvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _rgba_1);
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "Colour", [[
  ["colourCheckerChart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdDb2xvdXJDaGVja2VyQ2hhcnQnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ColourCheckerChart");
  }, ["self"]),
], [
  ["crayolaColourCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdDcmF5b2xhQ29sb3VyQ2F0YWxvZ3VlJwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "CrayolaColourCatalogue");
  }, ["self"]),
], [
  ["rybColourTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ1J5YkNvbG91clRhYmxlJykgewoJCQkoCgkJCQl3aGl0ZTogWzEuMCAxLjAgMS4wXSwKCQkJCXJlZDogWzEuMCAwLjAgMC4wXSwKCQkJCXllbGxvdzogWzEuMCAxLjAgMC4wXSwKCQkJCWJsdWU6IFswLjE2MyAwLjM3MyAwLjZdLAoJCQkJdmlvbGV0OiBbMC41IDAuMCAwLjVdLAoJCQkJZ3JlZW46IFswIDAuNjYgMC4yXSwKCQkJCW9yYW5nZTogWzEuMCAwLjUgMC4wXSwKCQkJCWJsYWNrOiBbMC4yIDAuMDk0IDAuMF0KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "RybColourTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([
          ["white", [1.0, 1.0, 1.0]],
          ["red", [1.0, 0.0, 0.0]],
          ["yellow", [1.0, 1.0, 0.0]],
          ["blue", [0.163, 0.373, 0.6]],
          ["violet", [0.5, 0.0, 0.5]],
          ["green", [0n, 0.66, 0.2]],
          ["orange", [1.0, 0.5, 0.0]],
          ["black", [0.2, 0.094, 0.0]],
        ]);
      }, []),
    );
  }, ["self"]),
], [
  ["svgColourCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdTdmdDb2xvdXJDYXRhbG9ndWUnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SvgColourCatalogue");
  }, ["self"]),
], [
  ["svgColourDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdmdDb2xvdXJDYXRhbG9ndWUuY29sbGVjdChDb2xvdXIvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_svgColourCatalogue_1(_self), _Colour_1);
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SvgColourCatalogue"],
      ["category", "Graphics/Colour"],
      ["url", "https://rohandrape.net/sw/hsc3-data/data/colour/svg.json"],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _solidus_2(_each, 255.0);
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ColourCheckerChart"],
      ["category", "Graphics/Colour"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/colour/colour-checker-chart.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _parseHexTriplet_1(_each);
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "CrayolaColourCatalogue"],
      ["category", "Graphics/Colour"],
      ["url", "https://rohandrape.net/sw/hsc3-data/data/colour/crayola.json"],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _solidus_2(_each, 255.0);
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
