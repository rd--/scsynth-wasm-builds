_declareType_6("SiUnit", false, "SiUnit", ["@Object", "@Store", "@Equal"], [
  "name",
  "symbol",
  "quantity",
  "dimension",
], "String");
_declareMethodList_3(["SiUnit"], "SiUnit", [[
  ["assertIsValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQlzZWxmLmlzQmFzZVVuaXQgfCB7CgkJCQlzZWxmLmlzRGVyaXZlZFVuaXQKCQkJfQoJCSkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2ludmFsaWQgU0kgdW5pdCBwYXJhbXRlcnMnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isBaseUnit_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _isDerivedUnit_1(_self);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "invalid SI unit paramters");
      }, []),
    );
  }, ["self"]),
], [
  ["isBaseUnit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNpQmFzZVVuaXRMaXN0LmluY2x1ZGVzKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2(_siBaseUnitList_1(_system), _self);
  }, ["self"]),
], [
  ["isDerivedUnit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Jhc2VVbml0Lm5vdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isBaseUnit_1(_self));
  }, ["self"]),
], [
  ["isNamedBy"],
  ["self", "symbolOrName"],
  "eyA6c2VsZiA6c3ltYm9sT3JOYW1lIHwKCQlzZWxmLm5hbWUgPSBzeW1ib2xPck5hbWUgfCB7CgkJCXNlbGYuc3ltYm9sID0gc3ltYm9sT3JOYW1lCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _symbolOrName) {
    /* Statements */
    return _verticalLine_2(
      _equalsSign_2(_name_1(_self), _symbolOrName),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_symbol_1(_self), _symbolOrName);
      }, []),
    );
  }, ["self", "symbolOrName"]),
]]);
_declareMethodList_3(["String"], "SiUnit", [[
  ["SiUnit"],
  ["name", "symbol", "quantity", "dimension"],
  "eyA6bmFtZSA6c3ltYm9sIDpxdWFudGl0eSA6ZGltZW5zaW9uIHwKCQl1bmNoZWNrZWRTaVVuaXQobmFtZSwgc3ltYm9sLCBxdWFudGl0eSwgZGltZW5zaW9uKQoJCS5hc3NlcnRJc1ZhbGlkCgl9",
  sl.annotateFunction(function (_name, _symbol, _quantity, _dimension) {
    /* Statements */
    return _assertIsValid_1(
      _uncheckedSiUnit_4(_name, _symbol, _quantity, _dimension),
    );
  }, ["name", "symbol", "quantity", "dimension"]),
], [
  ["isSiBaseUnit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaVVuaXRJZlByZXNlbnRJZkFic2VudCB7IDp1IHwKCQkJdS5pc0Jhc2VVbml0CgkJfSB7CgkJCWZhbHNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _siUnitIfPresentIfAbsent_3(
      _self,
      sl.annotateFunction(function (_u) {
        /* Statements */
        return _isBaseUnit_1(_u);
      }, ["u"]),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self"]),
], [
  ["isSiDerivedUnit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaVVuaXRJZlByZXNlbnRJZkFic2VudCB7IDp1IHwKCQkJdS5pc0Rlcml2ZWRVbml0CgkJfSB7CgkJCWZhbHNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _siUnitIfPresentIfAbsent_3(
      _self,
      sl.annotateFunction(function (_u) {
        /* Statements */
        return _isDerivedUnit_1(_u);
      }, ["u"]),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self"]),
], [
  ["isSiUnit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NpQmFzZVVuaXQgfCB7CgkJCXNlbGYuaXNTaURlcml2ZWRVbml0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isSiBaseUnit_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSiDerivedUnit_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["siBaseUnitIfPresentIfAbsent"],
  ["self", "whenPresent/1", "whenAbsent/0"],
  "eyA6c2VsZiA6d2hlblByZXNlbnQvMSA6d2hlbkFic2VudC8wIHwKCQlzeXN0ZW0uc2lCYXNlVW5pdExpc3QuZGV0ZWN0SWZGb3VuZElmTm9uZSB7IDplYWNoIHwKCQkJZWFjaC5pc05hbWVkQnkoc2VsZikKCQl9IHsgOnUgfAoJCQl3aGVuUHJlc2VudCh1KQoJCX0gewoJCQl3aGVuQWJzZW50KCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _whenPresent_1, _whenAbsent_0) {
    sl.splArityCheck(
      _whenPresent_1,
      1,
      "Function definition: _self, _whenPresent_1, _whenAbsent_0",
    );
    sl.splArityCheck(
      _whenAbsent_0,
      0,
      "Function definition: _self, _whenPresent_1, _whenAbsent_0",
    ); /* Statements */
    return _detectIfFoundIfNone_4(
      _siBaseUnitList_1(_system),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isNamedBy_2(_each, _self);
      }, ["each"]),
      sl.annotateFunction(function (_u) {
        /* Statements */
        return _whenPresent_1(_u);
      }, ["u"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenAbsent_0();
      }, []),
    );
  }, ["self", "whenPresent/1", "whenAbsent/0"]),
], [
  ["siUnit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaVVuaXRJZlByZXNlbnRJZkFic2VudChpZGVudGl0eS8xKSB7CgkJCXNlbGYuZXJyb3IoJ3NpVW5pdDogbm90IFNJIHVuaXQgbmFtZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _siUnitIfPresentIfAbsent_3(
      _self,
      _identity_1,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "siUnit: not SI unit name");
      }, []),
    );
  }, ["self"]),
], [
  ["siUnitIfPresentIfAbsent"],
  ["self", "whenPresent/1", "whenAbsent/0"],
  "eyA6c2VsZiA6d2hlblByZXNlbnQvMSA6d2hlbkFic2VudC8wIHwKCQlzZWxmLnNpQmFzZVVuaXRJZlByZXNlbnRJZkFic2VudCB7IDp1IHwKCQkJd2hlblByZXNlbnQodSkKCQl9IHsKCQkJc3lzdGVtLnNpTmFtZWREZXJpdmVkVW5pdExpc3QuZGV0ZWN0SWZGb3VuZElmTm9uZSB7IDplYWNoIHwKCQkJCWVhY2guaXNOYW1lZEJ5KHNlbGYpCgkJCX0geyA6dSB8CgkJCQl3aGVuUHJlc2VudCh1KQoJCQl9IHsKCQkJCXdoZW5BYnNlbnQoKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _whenPresent_1, _whenAbsent_0) {
    sl.splArityCheck(
      _whenPresent_1,
      1,
      "Function definition: _self, _whenPresent_1, _whenAbsent_0",
    );
    sl.splArityCheck(
      _whenAbsent_0,
      0,
      "Function definition: _self, _whenPresent_1, _whenAbsent_0",
    ); /* Statements */
    return _siBaseUnitIfPresentIfAbsent_3(
      _self,
      sl.annotateFunction(function (_u) {
        /* Statements */
        return _whenPresent_1(_u);
      }, ["u"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _detectIfFoundIfNone_4(
          _siNamedDerivedUnitList_1(_system),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _isNamedBy_2(_each, _self);
          }, ["each"]),
          sl.annotateFunction(function (_u) {
            /* Statements */
            return _whenPresent_1(_u);
          }, ["u"]),
          sl.annotateFunction(function () {
            /* Statements */
            return _whenAbsent_0();
          }, []),
        );
      }, []),
    );
  }, ["self", "whenPresent/1", "whenAbsent/0"]),
]]);
_declareMethodList_3(["@Cache"], "SiUnit", [[
  ["siBaseUnitList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NpQmFzZVVuaXRMaXN0JykgewoJCQlbCgkJCQl1bmNoZWNrZWRTaVVuaXQoJ2FtcGVyZScsICdBJywgJ2VsZWN0cmljIGN1cnJlbnQnLCAnSScpLAoJCQkJdW5jaGVja2VkU2lVbml0KCdjYW5kZWxhJywgJ2NkJywgJ2x1bWlub3VzIGludGVuc2l0eScsICdKJyksCgkJCQl1bmNoZWNrZWRTaVVuaXQoJ2tlbHZpbicsICdLJywgJ3RoZXJtb2R5bmFtaWMgdGVtcGVyYXR1cmUnLCAnzpgnKSwKCQkJCXVuY2hlY2tlZFNpVW5pdCgna2lsb2dyYW0nLCAna2cnLCAnbWFzcycsICdNJyksCgkJCQl1bmNoZWNrZWRTaVVuaXQoJ21ldHJlJywgJ20nLCAnbGVuZ3RoJywgJ0wnKSwKCQkJCXVuY2hlY2tlZFNpVW5pdCgnbW9sZScsICdtb2wnLCAnYW1vdW50IG9mIHN1YnN0YW5jZScsICdOJyksCgkJCQl1bmNoZWNrZWRTaVVuaXQoJ3NlY29uZCcsICdzJywgJ3RpbWUnLCAnVCcpCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "siBaseUnitList",
      sl.annotateFunction(function () {
        /* Statements */
        return [
          _uncheckedSiUnit_4("ampere", "A", "electric current", "I"),
          _uncheckedSiUnit_4("candela", "cd", "luminous intensity", "J"),
          _uncheckedSiUnit_4("kelvin", "K", "thermodynamic temperature", "Θ"),
          _uncheckedSiUnit_4("kilogram", "kg", "mass", "M"),
          _uncheckedSiUnit_4("metre", "m", "length", "L"),
          _uncheckedSiUnit_4("mole", "mol", "amount of substance", "N"),
          _uncheckedSiUnit_4("second", "s", "time", "T"),
        ];
      }, []),
    );
  }, ["self"]),
], [
  ["siNamedDerivedUnitList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NpTmFtZWREZXJpdmVkVW5pdExpc3QnKSB7CgkJCVsKCQkJCXVuY2hlY2tlZFNpVW5pdCgnYmVjcXVlcmVsJywgJ0JxJywgJ2FjdGl2aXR5JywgJ0EnKSwKCQkJCXVuY2hlY2tlZFNpVW5pdCgnaGVydHonLCAnSHonLCAnZnJlcXVlbmN5JywgJ2YnKSwKCQkJCXVuY2hlY2tlZFNpVW5pdCgnam91bGUnLCAnSicsIFsnZW5lcmd5JywgJ3dvcmsnLCAnaGVhdCddLCBbJ0UnLCAnVycsICdRJ10pLAoJCQkJdW5jaGVja2VkU2lVbml0KCdsdW1lbicsICdsbScsICdsdW1pbm91cyBmbHV4JywgJ86mdicpLAoJCQkJdW5jaGVja2VkU2lVbml0KCdsdXgnLCAnbHgnLCAnaWxsdW1pbmFuY2UnLCAnRXYnKSwKCQkJCXVuY2hlY2tlZFNpVW5pdCgnbmV3dG9uJywgJ04nLCBbJ2ZvcmNlJywgJ3dlaWdodCddLCBbJ0YnLCAnVyddKSwKCQkJCXVuY2hlY2tlZFNpVW5pdCgncGFzY2FsJywgJ1BhJywgWydwcmVzc3VyZScsICdzdHJlc3MnXSwgWydwJywgJ8+DJ10pLAoJCQkJdW5jaGVja2VkU2lVbml0KCdyYWRpYW4nLCAncmFkJywgJ3BsYW5lIGFuZ2xlJywgbmlsKSwKCQkJCXVuY2hlY2tlZFNpVW5pdCgnc3RlcmFkaWFuJywgJ3NyJywgJ3NvbGlkIGFuZ2xlJywgJ86pJyksCgkJCQl1bmNoZWNrZWRTaVVuaXQoJ3ZvbHQnLCAnVicsICdlbGVjdHJpYyBwb3RlbnRpYWwgZGlmZmVyZW5jZScsICdWJyksCgkJCQl1bmNoZWNrZWRTaVVuaXQoJ3dhdHQnLCAnVycsIFsncG93ZXInLCAncmFkaWFudCBmbHV4J10sIFsnUCcsICfOpmUnXSkKCQkJXQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "siNamedDerivedUnitList",
      sl.annotateFunction(function () {
        /* Statements */
        return [
          _uncheckedSiUnit_4("becquerel", "Bq", "activity", "A"),
          _uncheckedSiUnit_4("hertz", "Hz", "frequency", "f"),
          _uncheckedSiUnit_4("joule", "J", ["energy", "work", "heat"], [
            "E",
            "W",
            "Q",
          ]),
          _uncheckedSiUnit_4("lumen", "lm", "luminous flux", "Φv"),
          _uncheckedSiUnit_4("lux", "lx", "illuminance", "Ev"),
          _uncheckedSiUnit_4("newton", "N", ["force", "weight"], ["F", "W"]),
          _uncheckedSiUnit_4("pascal", "Pa", ["pressure", "stress"], [
            "p",
            "σ",
          ]),
          _uncheckedSiUnit_4("radian", "rad", "plane angle", null),
          _uncheckedSiUnit_4("steradian", "sr", "solid angle", "Ω"),
          _uncheckedSiUnit_4("volt", "V", "electric potential difference", "V"),
          _uncheckedSiUnit_4("watt", "W", ["power", "radiant flux"], [
            "P",
            "Φe",
          ]),
        ];
      }, []),
    );
  }, ["self"]),
]]);
