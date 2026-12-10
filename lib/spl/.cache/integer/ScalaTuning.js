/*  Requires: LibraryItem Tuning  */

_declareType_6("ScalaTuning", false, "ScalaTuning", ["@Object", "@Tuning"], [
  "tuningRecord",
], "Record");
_declareMethodList_3(["ScalaTuning"], "ScalaTuning", [[
  ["RatioTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmF0aW9UdW5pbmcoc2VsZi5yYXRpb3MpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RatioTuning_1(_ratios_1(_self));
  }, ["self"]),
], [
  ["cents"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYucGl0Y2hlczsKCQlhbnN3ZXIuYWRkRmlyc3QhKDApOwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _pitches_1(_self);
    _addFirstInPlace_2(_answer, 0n);
    return _answer;
  }, ["self"]),
], [
  ["degree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ2RlZ3JlZSddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_tuningRecord_1(_self), "degree");
  }, ["self"]),
], [
  ["description"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ2Rlc2NyaXB0aW9uJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_tuningRecord_1(_self), "description");
  }, ["self"]),
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmQuaW5jbHVkZXNLZXkoJ2xpbWl0JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includesKey_2(_tuningRecord_1(_self), "limit");
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ25hbWUnXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_tuningRecord_1(_self), "name");
  }, ["self"]),
], [
  ["octave"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9jdGF2ZSA9IHNlbGYudHVuaW5nUmVjb3JkWydvY3RhdmUnXTsKCQlvY3RhdmUuaXNOdW1iZXIuaWYgewoJCQlvY3RhdmUuY2VudHNUb1JhdGlvCgkJfSB7CgkJCW9jdGF2ZS5pc0xpc3QuaWYgewoJCQkJbGV0IFtudW1lcmF0b3IsIGRlbm9taW5hdG9yXSA9IG9jdGF2ZTsKCQkJCUZyYWN0aW9uKG51bWVyYXRvciwgZGVub21pbmF0b3IpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignb2N0YXZlOiBpbnZhbGlkIG9jdGF2ZScpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _octave = _at_2(_tuningRecord_1(_self), "octave");
    return _if_3(
      _isNumber_1(_octave),
      sl.annotateFunction(function () {
        /* Statements */
        return _centsToRatio_1(_octave);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isList_1(_octave),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar1 = _assertIsOfSize_2(_octave, 2n);
            let _numerator = _at_2(__SplVar1, 1n);
            let _denominator = _at_2(__SplVar1, 2n);
            return _Fraction_2(_numerator, _denominator);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "octave: invalid octave");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["pitches"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ3BpdGNoZXMnXS5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmlzTnVtYmVyLmlmIHsKCQkJCWVhY2gKCQkJfSB7CgkJCQllYWNoLmlzTGlzdC5pZiB7CgkJCQkJbGV0IFtudW1lcmF0b3IsIGRlbm9taW5hdG9yXSA9IGVhY2g7CgkJCQkJRnJhY3Rpb24obnVtZXJhdG9yLCBkZW5vbWluYXRvcikKCQkJCX0gewoJCQkJCXNlbGYuZXJyb3IoJ3BpdGNoZXM6IGludmFsaWQgcGl0Y2gnKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _at_2(_tuningRecord_1(_self), "pitches"),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _isNumber_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _each;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isList_1(_each),
              sl.annotateFunction(function () {
                /* Statements */
                let __SplVar2 = _assertIsOfSize_2(_each, 2n);
                let _numerator = _at_2(__SplVar2, 1n);
                let _denominator = _at_2(__SplVar2, 2n);
                return _Fraction_2(_numerator, _denominator);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "pitches: invalid pitch");
              }, []),
            );
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["primeLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ2xpbWl0J10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_tuningRecord_1(_self), "limit");
  }, ["self"]),
], [
  ["ratios"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYucGl0Y2hlczsKCQlhbnN3ZXIuYWxsU2F0aXNmeShpc1JhdGlvbmFsLzEpLmlmRmFsc2UgewoJCQlzZWxmLmVycm9yKCdyYXRpb3M6IG5vbi1yYXRpbyBwaXRjaCcpCgkJfTsKCQlhbnN3ZXIuYWRkRmlyc3QhKDEvMSk7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _pitches_1(_self);
    _ifFalse_2(
      _allSatisfy_2(_answer, _isRational_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "ratios: non-ratio pitch");
      }, []),
    );
    _addFirstInPlace_2(_answer, _Fraction_2(1n, 1n));
    return _answer;
  }, ["self"]),
], [
  ["tuningLatticeGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1JhdGlvbmFsLmlmIHsKCQkJUmF0aW9UdW5pbmcoc2VsZikudHVuaW5nTGF0dGljZUdyYXBoCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3R1bmluZ0xhdHRpY2VHcmFwaDogaXJyYXRpb25hbCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isRational_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _tuningLatticeGraph_1(_RatioTuning_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "tuningLatticeGraph: irrational");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "ScalaTuning", [[
  ["ScalaTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkU2NhbGFUdW5pbmcoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedScalaTuning_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "ScalaTuning", [[
  ["scalaIntervalArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NjYWxhSW50ZXJ2YWxBcmNoaXZlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ScalaIntervalArchive");
  }, ["self"]),
], [
  ["scalaRationalTuningArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NjYWxhUmF0aW9uYWxUdW5pbmdBcmNoaXZlJykgewoJCQlzZWxmLnNjYWxhVHVuaW5nQXJjaGl2ZS5zZWxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmlzUmF0aW9uYWwKCQkJfS5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5SYXRpb1R1bmluZwoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "scalaRationalTuningArchive",
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _select_2(
            _scalaTuningArchive_1(_self),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _isRational_1(_each);
            }, ["each"]),
          ),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _RatioTuning_1(_each);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["scalaScaleArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NjYWxhU2NhbGVBcmNoaXZlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ScalaScaleArchive");
  }, ["self"]),
], [
  ["scalaTuningArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NjYWxhVHVuaW5nQXJjaGl2ZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ScalaTuningArchive");
  }, ["self"]),
], [
  ["scalaTuningMetaArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NjYWxhVHVuaW5nTWV0YUFyY2hpdmUnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ScalaTuningMetaArchive");
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Fraction", "Integer"], "ScalaTuning", [[
  ["intervalName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNjYWxhSW50ZXJ2YWxBcmNoaXZlLmtleUF0VmFsdWVJZkFic2VudCgKCQkJc2VsZgoJCSkgewoJCQknKnVubmFtZWQgaW50ZXJ2YWwqJwoJCX0ucmVwbGFjZUFwb3N0cm9waGVXaXRoUmlnaHRTaW5nbGVRdW90YXRpb25NYXJrCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _replaceApostropheWithRightSingleQuotationMark_1(
      _keyAtValueIfAbsent_3(
        _scalaIntervalArchive_1(_system),
        _self,
        sl.annotateFunction(function () {
          /* Statements */
          return "*unnamed interval*";
        }, []),
      ),
    );
  }, ["self"]),
], [
  ["intervalNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcnZhbE5hbWUuc3BsaXRPbignLCAnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splitOn_2(_intervalName_1(_self), ", ");
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "ScalaTuning", [[
  ["namedInterval"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFyY2hpdmUgPSBzeXN0ZW0uc2NhbGFJbnRlcnZhbEFyY2hpdmU7CgkJYXJjaGl2ZS5hdElmQWJzZW50KHNlbGYpIHsKCQkJYXJjaGl2ZS5rZXlzLmRldGVjdElmRm91bmRJZk5vbmUgeyA6a2V5IHwKCQkJCWtleS5zcGxpdE9uKCcsICcpLmluY2x1ZGVzKHNlbGYpCgkJCX0geyA6a2V5IHwKCQkJCWFyY2hpdmUuYXQoa2V5KQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ25hbWVkSW50ZXJ2YWw6IG5vIHN1Y2ggaW50ZXJ2YWwnKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _archive = _scalaIntervalArchive_1(_system);
    return _atIfAbsent_3(
      _archive,
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _detectIfFoundIfNone_4(
          _keys_1(_archive),
          sl.annotateFunction(function (_key) {
            /* Statements */
            return _includes_2(_splitOn_2(_key, ", "), _self);
          }, ["key"]),
          sl.annotateFunction(function (_key) {
            /* Statements */
            return _at_2(_archive, _key);
          }, ["key"]),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "namedInterval: no such interval");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["namedTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNjYWxhVHVuaW5nQXJjaGl2ZS5hdElmQWJzZW50KHNlbGYpIHsKCQkJc2VsZi5lcnJvcignbmFtZWRUdW5pbmc6IG5vIHN1Y2ggdHVuaW5nJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _scalaTuningArchive_1(_system),
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedTuning: no such tuning");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ScalaTuning", [[
  ["intervalName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGludGVydmFsTmFtZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _intervalName_1);
  }, ["self"]),
], [
  ["tuningName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXN5c3RlbS5zY2FsYVJhdGlvbmFsVHVuaW5nQXJjaGl2ZS5kZXRlY3RJZkZvdW5kSWZOb25lIHsgOmVhY2ggfAoJCQkJZWFjaC5yYXRpb3MgfiBzZWxmCgkJCX0geyA6ZWFjaCB8CgkJCQllYWNoLm5hbWUKCQkJfSB7CgkJCQknKnVubmFtZWQgdHVuaW5nKicKCQkJfQoJCX0gewoJCQlzZWxmLmNvbGxlY3QodHVuaW5nTmFtZS8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _detectIfFoundIfNone_4(
          _scalaRationalTuningArchive_1(_system),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _tilde_2(_ratios_1(_each), _self);
          }, ["each"]),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _name_1(_each);
          }, ["each"]),
          sl.annotateFunction(function () {
            /* Statements */
            return "*unnamed tuning*";
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _tuningName_1);
      }, []),
    );
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ScalaScaleArchive"],
      ["category", "Music/Tuning"],
      ["url", "https://rohandrape.net/sw/hmt/data/json/scala-modenam.json"],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              let __SplVar3 = _assertIsOfSize_2(_each, 3n);
              let _zeroIndexedStartIndex = _at_2(__SplVar3, 1n);
              let _intervals = _at_2(__SplVar3, 2n);
              let _description = _at_2(__SplVar3, 3n);
              return _Scale_3(
                _L_1(_intervals),
                _description,
                _plusSign_2(_L_1(_zeroIndexedStartIndex), 1n),
              );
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
      ["name", "ScalaIntervalArchive"],
      ["category", "Music/Tuning"],
      ["url", "https://rohandrape.net/sw/hmt/data/json/scala-intnam.json"],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          let _answer = _Record_0();
          _keysAndValuesDo_2(
            _libraryItem,
            sl.annotateFunction(function (_key, _value) {
              /* Statements */
              let __SplVar4 = _assertIsOfSize_2(_value, 2n);
              let _n = _at_2(__SplVar4, 1n);
              let _d = _at_2(__SplVar4, 2n);
              return _addInPlace_2(
                _answer,
                _hyphenMinusGreaterThanSign_2(_key, _Fraction_2(_n, _d)),
              );
            }, ["key", "value"]),
          );
          return _answer;
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ScalaTuningArchive"],
      ["category", "Music/Tuning"],
      ["url", "https://rohandrape.net/sw/hmt/data/json/scala-db.json"],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(_libraryItem, _ScalaTuning_1);
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ScalaTuningMetaArchive"],
      ["category", "Music/Tuning"],
      ["url", "https://rohandrape.net/sw/hmt/data/json/scala-meta-au.json"],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
