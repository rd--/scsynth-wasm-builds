/*  Requires: Frequency  */

_declareMethodList_3(["@Frequency"], "Pitch", [[
  ["linearOctave"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuaW5IZXJ0eiAqICgxIC8gNDQwKSkubG9nMiArIDQuNzUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _log2_1(_asterisk_2(_inHertz_1(_self), _solidus_2(1n, 440n))),
      4.75,
    );
  }, ["self"]),
], [
  ["midiNoteNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuaW5IZXJ0eiAqICgxIC8gNDQwKSkubG9nMiAqIDEyICsgNjkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(
        _log2_1(_asterisk_2(_inHertz_1(_self), _solidus_2(1n, 440n))),
        12n,
      ),
      69n,
    );
  }, ["self"]),
], [
  ["octavePitchClass"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taWRpTm90ZU51bWJlci5taWRpTm90ZU51bWJlclRvT2N0YXZlUGl0Y2hDbGFzcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midiNoteNumberToOctavePitchClass_1(_midiNoteNumber_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "Pitch", [[
  ["cpsCv"],
  ["f", "f0"],
  "eyA6ZiA6ZjAgfAoJCShmIC8gZjApLmxvZzIKCX0=",
  sl.annotateFunction(function (_f, _f0) {
    /* Statements */
    return _log2_1(_solidus_2(_f, _f0));
  }, ["f", "f0"]),
], [
  ["cpsCv"],
  ["f"],
  "eyA6ZiB8CgkJKGYgLyAyNjEuNjI1NikubG9nMgoJfQ==",
  sl.annotateFunction(function (_f) {
    /* Statements */
    return _log2_1(_solidus_2(_f, 261.6256));
  }, ["f"]),
], [
  ["cvCps"],
  ["v", "f0"],
  "eyA6diA6ZjAgfAoJCWYwICogKDIgXiB2KQoJfQ==",
  sl.annotateFunction(function (_v, _f0) {
    /* Statements */
    return _asterisk_2(_f0, _circumflexAccent_2(2n, _v));
  }, ["v", "f0"]),
], [
  ["cvCps"],
  ["v"],
  "eyA6diB8CgkJMjYxLjYyNTYgKiAoMiBeIHYpCgl9",
  sl.annotateFunction(function (_v) {
    /* Statements */
    return _asterisk_2(261.6256, _circumflexAccent_2(2n, _v));
  }, ["v"]),
], [
  ["linearOctave"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDQ0MCAqICgyIF4gKHNlbGYgLSA0Ljc1KSkpLmhlcnR6Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hertz_1(
      _asterisk_2(440n, _circumflexAccent_2(2n, _hyphenMinus_2(_self, 4.75))),
    );
  }, ["self"]),
], [
  ["midiNoteNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDQ0MCAqICgyIF4gKChzZWxmIC0gNjkpICogKDEgLyAxMikpKSkuaGVydHoKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hertz_1(
      _asterisk_2(
        440n,
        _circumflexAccent_2(
          2n,
          _asterisk_2(_hyphenMinus_2(_self, 69n), _solidus_2(1n, 12n)),
        ),
      ),
    );
  }, ["self"]),
], [
  ["midiNoteNumberToOctavePitchClass"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9jdGF2ZSA9IChzZWxmIC8gMTIpLmZsb29yIC0gMTsKCQlsZXQgemVybyA9IChvY3RhdmUgKyAxKSAqIDEyOwoJCWxldCBwaXRjaENsYXNzID0gKHNlbGYgLSB6ZXJvKSAvIDEwMDsKCQlvY3RhdmUgKyBwaXRjaENsYXNzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _octave = _hyphenMinus_2(_floor_1(_solidus_2(_self, 12n)), 1n);
    let _zero = _asterisk_2(_plusSign_2(_octave, 1n), 12n);
    let _pitchClass = _solidus_2(_hyphenMinus_2(_self, _zero), 100n);
    return _plusSign_2(_octave, _pitchClass);
  }, ["self"]),
], [
  ["octavePitchClass"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vY3RhdmVQaXRjaENsYXNzVG9NaWRpTm90ZU51bWJlci5taWRpTm90ZU51bWJlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midiNoteNumber_1(_octavePitchClassToMidiNoteNumber_1(_self));
  }, ["self"]),
], [
  ["octavePitchClassToMidiNoteNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9jdGF2ZSA9IHNlbGYuZmxvb3I7CgkJbGV0IHBpdGNoQ2xhc3MgPSAoc2VsZiAtIG9jdGF2ZSkgKiAxMDA7CgkJKG9jdGF2ZSArIDEpICogMTIgKyBwaXRjaENsYXNzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _octave = _floor_1(_self);
    let _pitchClass = _asterisk_2(_hyphenMinus_2(_self, _octave), 100n);
    return _plusSign_2(_asterisk_2(_plusSign_2(_octave, 1n), 12n), _pitchClass);
  }, ["self"]),
]]);
_declareMethodList_3(["@Frequency"], "Pitch", [[
  ["cps"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkhlcnR6Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _inHertz_1(_self);
  }, ["self"]),
], [
  ["midi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taWRpTm90ZU51bWJlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midiNoteNumber_1(_self);
  }, ["self"]),
], [
  ["oct"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lYXJPY3RhdmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearOctave_1(_self);
  }, ["self"]),
], [
  ["pch"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vY3RhdmVQaXRjaENsYXNzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _octavePitchClass_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "Pitch", [[
  ["cps"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZXJ0egoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hertz_1(_self);
  }, ["self"]),
], [
  ["midi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taWRpTm90ZU51bWJlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midiNoteNumber_1(_self);
  }, ["self"]),
], [
  ["oct"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lYXJPY3RhdmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearOctave_1(_self);
  }, ["self"]),
], [
  ["pch"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vY3RhdmVQaXRjaENsYXNzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _octavePitchClass_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "Pitch", [[
  ["cancelFlat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiArIDAuMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_self, 0.1);
  }, ["self"]),
], [
  ["cancelSharp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAtIDAuMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_self, 0.1);
  }, ["self"]),
], [
  ["flat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAtIDAuMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_self, 0.1);
  }, ["self"]),
], [
  ["quarterToneFlat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAtIDAuMDUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_self, 0.05);
  }, ["self"]),
], [
  ["quarterToneSharp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiArIDAuMDUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_self, 0.05);
  }, ["self"]),
], [
  ["sharp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiArIDAuMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_self, 0.1);
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Pitch", [[
  ["cpsCv"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNwc0N2LzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cpsCv_1);
  }, ["self"]),
], [
  ["cpsCv"],
  ["self", "f0"],
  "eyA6c2VsZiA6ZjAgfAoJCXNlbGYuY29sbGVjdCB7IDpmIHwKCQkJKGYgLyBmMCkubG9nMgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _f0) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_f) {
        /* Statements */
        return _log2_1(_solidus_2(_f, _f0));
      }, ["f"]),
    );
  }, ["self", "f0"]),
], [
  ["cvCps"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGN2Q3BzLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cvCps_1);
  }, ["self"]),
], [
  ["cvCps"],
  ["self", "f0"],
  "eyA6c2VsZiA6ZjAgfAoJCXNlbGYuY29sbGVjdCB7IDp2IHwKCQkJZjAgKiAoMiBeIHYpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _f0) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        return _asterisk_2(_f0, _circumflexAccent_2(2n, _v));
      }, ["v"]),
    );
  }, ["self", "f0"]),
]]);
