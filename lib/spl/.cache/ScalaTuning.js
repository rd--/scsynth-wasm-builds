/*  Requires: LibraryItem Tuning  */

_declareType_6("ScalaTuning", false, "ScalaTuning", ["@Object", "@Tuning"], [
  "tuningRecord",
], "Record");
_declareMethodList_3(["ScalaTuning"], "ScalaTuning", [[
  ["RatioTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmF0aW9UdW5pbmcoc2VsZi5yYXRpb3MpCgl9",
  function (_self) {
    return _RatioTuning_1(_ratios_1(_self));
  },
], [
  ["cents"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYucGl0Y2hlczsKCQlhbnN3ZXIuYWRkRmlyc3QhKDApOwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = _pitches_1(_self);
    _addFirstInPlace_2(_answer, 0n);
    return _answer;
  },
], [
  ["degree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ2RlZ3JlZSddCgl9",
  function (_self) {
    return _at_2(_tuningRecord_1(_self), "degree");
  },
], [
  ["description"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ2Rlc2NyaXB0aW9uJ10KCX0=",
  function (_self) {
    return _at_2(_tuningRecord_1(_self), "description");
  },
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmQuaW5jbHVkZXNLZXkoJ2xpbWl0JykKCX0=",
  function (_self) {
    return _includesKey_2(_tuningRecord_1(_self), "limit");
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ25hbWUnXQoJfQ==",
  function (_self) {
    return _at_2(_tuningRecord_1(_self), "name");
  },
], [
  ["octave"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9jdGF2ZSA9IHNlbGYudHVuaW5nUmVjb3JkWydvY3RhdmUnXTsKCQlvY3RhdmUuaXNOdW1iZXIuaWYgewoJCQlvY3RhdmUuY2VudHNUb1JhdGlvCgkJfSB7CgkJCW9jdGF2ZS5pc0xpc3QuaWYgewoJCQkJbGV0IFtudW1lcmF0b3IsIGRlbm9taW5hdG9yXSA9IG9jdGF2ZTsKCQkJCUZyYWN0aW9uKG51bWVyYXRvciwgZGVub21pbmF0b3IpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignb2N0YXZlOiBpbnZhbGlkIG9jdGF2ZScpCgkJCX0KCQl9Cgl9",
  function (_self) {
    let _octave = _at_2(_tuningRecord_1(_self), "octave");
    return _if_3(_isNumber_1(_octave), function () {
      return _centsToRatio_1(_octave);
    }, function () {
      return _if_3(_isList_1(_octave), function () {
        let __SplVar1 = _assertIsOfSize_2(_octave, 2n);
        let _numerator = _at_2(__SplVar1, 1n);
        let _denominator = _at_2(__SplVar1, 2n);
        return _Fraction_2(_numerator, _denominator);
      }, function () {
        return _error_2(_self, "octave: invalid octave");
      });
    });
  },
], [
  ["pitches"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ3BpdGNoZXMnXS5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmlzTnVtYmVyLmlmIHsKCQkJCWVhY2gKCQkJfSB7CgkJCQllYWNoLmlzTGlzdC5pZiB7CgkJCQkJbGV0IFtudW1lcmF0b3IsIGRlbm9taW5hdG9yXSA9IGVhY2g7CgkJCQkJRnJhY3Rpb24obnVtZXJhdG9yLCBkZW5vbWluYXRvcikKCQkJCX0gewoJCQkJCXNlbGYuZXJyb3IoJ3BpdGNoZXM6IGludmFsaWQgcGl0Y2gnKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _collect_2(
      _at_2(_tuningRecord_1(_self), "pitches"),
      function (_each) {
        return _if_3(_isNumber_1(_each), function () {
          return _each;
        }, function () {
          return _if_3(_isList_1(_each), function () {
            let __SplVar2 = _assertIsOfSize_2(_each, 2n);
            let _numerator = _at_2(__SplVar2, 1n);
            let _denominator = _at_2(__SplVar2, 2n);
            return _Fraction_2(_numerator, _denominator);
          }, function () {
            return _error_2(_self, "pitches: invalid pitch");
          });
        });
      },
    );
  },
], [
  ["primeLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdSZWNvcmRbJ2xpbWl0J10KCX0=",
  function (_self) {
    return _at_2(_tuningRecord_1(_self), "limit");
  },
], [
  ["ratios"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYucGl0Y2hlczsKCQlhbnN3ZXIuYWxsU2F0aXNmeShpc1JhdGlvbmFsLzEpLmlmRmFsc2UgewoJCQlzZWxmLmVycm9yKCdyYXRpb3M6IG5vbi1yYXRpbyBwaXRjaCcpCgkJfTsKCQlhbnN3ZXIuYWRkRmlyc3QhKDEvMSk7CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = _pitches_1(_self);
    _ifFalse_2(_allSatisfy_2(_answer, _isRational_1), function () {
      return _error_2(_self, "ratios: non-ratio pitch");
    });
    _addFirstInPlace_2(_answer, _Fraction_2(1n, 1n));
    return _answer;
  },
], [
  ["tuningLatticeGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1JhdGlvbmFsLmlmIHsKCQkJUmF0aW9UdW5pbmcoc2VsZikudHVuaW5nTGF0dGljZUdyYXBoCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3R1bmluZ0xhdHRpY2VHcmFwaDogaXJyYXRpb25hbCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isRational_1(_self), function () {
      return _tuningLatticeGraph_1(_RatioTuning_1(_self));
    }, function () {
      return _error_2(_self, "tuningLatticeGraph: irrational");
    });
  },
]]);
_declareMethodList_3(["Record"], "ScalaTuning", [[
  ["ScalaTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkU2NhbGFUdW5pbmcoc2VsZikKCX0=",
  function (_self) {
    return _uncheckedScalaTuning_1(_self);
  },
]]);
_declareMethodList_3(["System"], "ScalaTuning", [[
  ["scalaIntervalArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NjYWxhSW50ZXJ2YWxBcmNoaXZlJykKCX0=",
  function (_self) {
    return _requireLibraryItem_2(_self, "ScalaIntervalArchive");
  },
], [
  ["scalaRationalTuningArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NjYWxhUmF0aW9uYWxUdW5pbmdBcmNoaXZlJykgewoJCQlzZWxmLnNjYWxhVHVuaW5nQXJjaGl2ZS5zZWxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmlzUmF0aW9uYWwKCQkJfS5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJUmF0aW9UdW5pbmcoZWFjaCkKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "scalaRationalTuningArchive", function () {
      return _collect_2(
        _select_2(_scalaTuningArchive_1(_self), function (_each) {
          return _isRational_1(_each);
        }),
        function (_each) {
          return _RatioTuning_1(_each);
        },
      );
    });
  },
], [
  ["scalaScaleArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NjYWxhU2NhbGVBcmNoaXZlJykKCX0=",
  function (_self) {
    return _requireLibraryItem_2(_self, "ScalaScaleArchive");
  },
], [
  ["scalaTuningArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NjYWxhVHVuaW5nQXJjaGl2ZScpCgl9",
  function (_self) {
    return _requireLibraryItem_2(_self, "ScalaTuningArchive");
  },
], [
  ["scalaTuningMetaArchive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1NjYWxhVHVuaW5nTWV0YUFyY2hpdmUnKQoJfQ==",
  function (_self) {
    return _requireLibraryItem_2(_self, "ScalaTuningMetaArchive");
  },
]]);
_declareMethodList_3(["Float", "Fraction", "Integer"], "ScalaTuning", [[
  ["intervalName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNjYWxhSW50ZXJ2YWxBcmNoaXZlLmtleUF0VmFsdWVJZkFic2VudCgKCQkJc2VsZgoJCSkgewoJCQknKnVubmFtZWQgaW50ZXJ2YWwqJwoJCX0ucmVwbGFjZUFwb3N0cm9waGVXaXRoUmlnaHRTaW5nbGVRdW90YXRpb25NYXJrCgl9",
  function (_self) {
    return _replaceApostropheWithRightSingleQuotationMark_1(
      _keyAtValueIfAbsent_3(
        _scalaIntervalArchive_1(_system),
        _self,
        function () {
          return "*unnamed interval*";
        },
      ),
    );
  },
], [
  ["intervalName"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5pbnRlcnZhbE5hbWUuc3BsaXRPbignLCAnKS50YWtlKG4pLnN0cmluZ0pvaW4oJywgJykKCX0=",
  function (_self, _n) {
    return _stringJoin_2(
      _take_2(_splitOn_2(_intervalName_1(_self), ", "), _n),
      ", ",
    );
  },
], [
  ["intervalNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcnZhbE5hbWUuc3BsaXRPbignLCAnKQoJfQ==",
  function (_self) {
    return _splitOn_2(_intervalName_1(_self), ", ");
  },
]]);
_declareMethodList_3(["String"], "ScalaTuning", [[
  ["namedInterval"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFyY2hpdmUgPSBzeXN0ZW0uc2NhbGFJbnRlcnZhbEFyY2hpdmU7CgkJYXJjaGl2ZS5hdElmQWJzZW50KHNlbGYpIHsKCQkJYXJjaGl2ZS5rZXlzLmRldGVjdElmRm91bmRJZk5vbmUgeyA6a2V5IHwKCQkJCWtleS5zcGxpdE9uKCcsICcpLmluY2x1ZGVzKHNlbGYpCgkJCX0geyA6a2V5IHwKCQkJCWFyY2hpdmUuYXQoa2V5KQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ25hbWVkSW50ZXJ2YWw6IG5vIHN1Y2ggaW50ZXJ2YWwnKQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    let _archive = _scalaIntervalArchive_1(_system);
    return _atIfAbsent_3(_archive, _self, function () {
      return _detectIfFoundIfNone_4(_keys_1(_archive), function (_key) {
        return _includes_2(_splitOn_2(_key, ", "), _self);
      }, function (_key) {
        return _at_2(_archive, _key);
      }, function () {
        return _error_2(_self, "namedInterval: no such interval");
      });
    });
  },
], [
  ["namedTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNjYWxhVHVuaW5nQXJjaGl2ZS5hdElmQWJzZW50KHNlbGYpIHsKCQkJc2VsZi5lcnJvcignbmFtZWRUdW5pbmc6IG5vIHN1Y2ggdHVuaW5nJykKCQl9Cgl9",
  function (_self) {
    return _atIfAbsent_3(_scalaTuningArchive_1(_system), _self, function () {
      return _error_2(_self, "namedTuning: no such tuning");
    });
  },
]]);
_declareMethodList_3(["List"], "ScalaTuning", [[
  ["intervalName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGludGVydmFsTmFtZS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _intervalName_1);
  },
], [
  ["intervalName"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb2xsZWN0IHsgOnggfAoJCQl4LmludGVydmFsTmFtZShuKQoJCX0KCX0=",
  function (_self, _n) {
    return _collect_2(_self, function (_x) {
      return _intervalName_2(_x, _n);
    });
  },
], [
  ["tuningName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXN5c3RlbS5zY2FsYVJhdGlvbmFsVHVuaW5nQXJjaGl2ZS5kZXRlY3RJZkZvdW5kSWZOb25lIHsgOmVhY2ggfAoJCQkJZWFjaC5yYXRpb3MgfiBzZWxmCgkJCX0geyA6ZWFjaCB8CgkJCQllYWNoLm5hbWUKCQkJfSB7CgkJCQknKnVubmFtZWQgdHVuaW5nKicKCQkJfQoJCX0gewoJCQlzZWxmLmNvbGxlY3QodHVuaW5nTmFtZS8xKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isVector_1(_self), function () {
      return _detectIfFoundIfNone_4(
        _scalaRationalTuningArchive_1(_system),
        function (_each) {
          return _tilde_2(_ratios_1(_each), _self);
        },
        function (_each) {
          return _name_1(_each);
        },
        function () {
          return "*unnamed tuning*";
        },
      );
    }, function () {
      return _collect_2(_self, _tuningName_1);
    });
  },
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ScalaScaleArchive"],
      ["category", "Music/Tuning"],
      ["url", "https://rohandrape.net/sw/hmt/data/json/scala-modenam.json"],
      ["mimeType", "application/json"],
      ["parser", function (_libraryItem) {
        return _collect_2(_libraryItem, function (_each) {
          let __SplVar3 = _assertIsOfSize_2(_each, 3n);
          let _zeroIndexedStartIndex = _at_2(__SplVar3, 1n);
          let _intervals = _at_2(__SplVar3, 2n);
          let _description = _at_2(__SplVar3, 3n);
          return _Scale_3(
            _L_1(_intervals),
            _description,
            _plusSign_2(_L_1(_zeroIndexedStartIndex), 1n),
          );
        });
      }],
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
      ["parser", function (_libraryItem) {
        let _answer = _Record_0();
        _keysAndValuesDo_2(_libraryItem, function (_key, _value) {
          let __SplVar4 = _assertIsOfSize_2(_value, 2n);
          let _n = _at_2(__SplVar4, 1n);
          let _d = _at_2(__SplVar4, 2n);
          return _addInPlace_2(
            _answer,
            _hyphenMinusGreaterThanSign_2(_key, _Fraction_2(_n, _d)),
          );
        });
        return _answer;
      }],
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
      ["parser", function (_libraryItem) {
        return _collect_2(_libraryItem, _ScalaTuning_1);
      }],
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
