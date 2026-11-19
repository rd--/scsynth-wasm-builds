/*  Requires: Clock Ugen  */

sl.addType(
  false,
  "TextureProgram",
  "Texture",
  ["@Object"],
  ["iterationCounter", "soundBlock", "envelopeBlock", "delayTimeBlock"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "TextureProgram",
);

sl.addMethodToExistingType(
  "TextureProgram",
  "Texture",
  "play",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _schedule_1(sl.annotateFunction(function (_currentTime) {
      /* Statements */
      _playAt_2(
        _unaryApply_2(
          _envelopeBlock_1(_self),
          _cull_2(_soundBlock_1(_self), _iterationCounter_1(_self)),
        ),
        _currentTime,
      );
      _iterationCounterMutateInPlace_2(
        _self,
        _plusSign_2(_iterationCounter_1(_self), 1n),
      );
      return _nullaryApply_1(_delayTimeBlock_1(_self));
    }, ["currentTime"]));
  }, ["self"]),
  "{ :self |\n\t\t{ :currentTime |\n\t\t\tself.envelopeBlock.unaryApply(\n\t\t\t\tself.soundBlock.cull(\n\t\t\t\t\tself.iterationCounter\n\t\t\t\t)\n\t\t\t).playAt(currentTime);\n\t\t\tself.iterationCounter := self.iterationCounter + 1;\n\t\t\tself.delayTimeBlock.nullaryApply\n\t\t}.schedule\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Texture",
  "TextureProgram",
  ["soundBlock/0", "envelopeBlock/1", "delayTime/0"],
  sl.annotateFunction(function (_soundBlock_0, _envelopeBlock_1, _delayTime_0) {
    sl.splArityCheck(
      _soundBlock_0,
      0,
      "Block definition: _soundBlock_0, _envelopeBlock_1, _delayTime_0",
    );
    sl.splArityCheck(
      _envelopeBlock_1,
      1,
      "Block definition: _soundBlock_0, _envelopeBlock_1, _delayTime_0",
    );
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Block definition: _soundBlock_0, _envelopeBlock_1, _delayTime_0",
    ); /* Statements */
    return _initializeSlots_5(
      _newTextureProgram_0(),
      0n,
      _soundBlock_0,
      _envelopeBlock_1,
      _delayTime_0,
    );
  }, ["soundBlock/0", "envelopeBlock/1", "delayTime/0"]),
  "{ :soundBlock/0 :envelopeBlock/1 :delayTime/0 |\n\t\tnewTextureProgram().initializeSlots(\n\t\t\t0,\n\t\t\tsoundBlock/0,\n\t\t\tenvelopeBlock/1,\n\t\t\tdelayTime/0\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Texture",
  "withOverlapEnvelope",
  ["aUgen", "sustainTime", "transitionTime"],
  sl.annotateFunction(function (_aUgen, _sustainTime, _transitionTime) {
    /* Statements */
    let _env = _Env_6(
      [0n, 1n, 1n, 0n],
      [_transitionTime, _sustainTime, _transitionTime],
      "sin",
      null,
      null,
      0n,
    );
    let _amp = _envGen_6(1n, 1n, 0n, 1n, 2n, _env);
    return _out_2(0n, _asterisk_2(_aUgen, _amp));
  }, ["aUgen", "sustainTime", "transitionTime"]),
  "{ :aUgen :sustainTime :transitionTime |\n\t\tlet env = Env(\n\t\t\t[0, 1, 1, 0],\n\t\t\t[transitionTime, sustainTime, transitionTime],\n\t\t\t'sin',\n\t\t\tnil,\n\t\t\tnil,\n\t\t\t0\n\t\t);\n\t\tlet amp = envGen(1, 1, 0, 1, 2, env);\n\t\tout(0, aUgen * amp)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Texture",
  "withOverlapEnvelope",
  ["aUgen", "sustainTime", "transitionTime"],
  sl.annotateFunction(function (_aUgen, _sustainTime, _transitionTime) {
    /* Statements */
    let _env = _Env_6(
      [0n, 1n, 1n, 0n],
      [_transitionTime, _sustainTime, _transitionTime],
      "sin",
      null,
      null,
      0n,
    );
    let _amp = _envGen_6(1n, 1n, 0n, 1n, 2n, _env);
    return _out_2(0n, _asterisk_2(_aUgen, _amp));
  }, ["aUgen", "sustainTime", "transitionTime"]),
  "{ :aUgen :sustainTime :transitionTime |\n\t\tlet env = Env(\n\t\t\t[0, 1, 1, 0],\n\t\t\t[transitionTime, sustainTime, transitionTime],\n\t\t\t'sin',\n\t\t\tnil,\n\t\t\tnil,\n\t\t\t0\n\t\t);\n\t\tlet amp = envGen(1, 1, 0, 1, 2, env);\n\t\tout(0, aUgen * amp)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "Texture",
  "withOverlapEnvelope",
  ["aUgen", "sustainTime", "transitionTime"],
  sl.annotateFunction(function (_aUgen, _sustainTime, _transitionTime) {
    /* Statements */
    let _env = _Env_6(
      [0n, 1n, 1n, 0n],
      [_transitionTime, _sustainTime, _transitionTime],
      "sin",
      null,
      null,
      0n,
    );
    let _amp = _envGen_6(1n, 1n, 0n, 1n, 2n, _env);
    return _out_2(0n, _asterisk_2(_aUgen, _amp));
  }, ["aUgen", "sustainTime", "transitionTime"]),
  "{ :aUgen :sustainTime :transitionTime |\n\t\tlet env = Env(\n\t\t\t[0, 1, 1, 0],\n\t\t\t[transitionTime, sustainTime, transitionTime],\n\t\t\t'sin',\n\t\t\tnil,\n\t\t\tnil,\n\t\t\t0\n\t\t);\n\t\tlet amp = envGen(1, 1, 0, 1, 2, env);\n\t\tout(0, aUgen * amp)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Texture",
  "overlapTextureProgram",
  ["self", "sustainTime", "transitionTime", "overlap"],
  sl.annotateFunction(
    function (_self, _sustainTime, _transitionTime, _overlap) {
      /* Statements */
      let _delayTime = _solidus_2(
        _plusSign_2(_sustainTime, _asterisk_2(_transitionTime, 2n)),
        _overlap,
      );
      let _envelopeBlock_1 = sl.annotateFunction(function (_sound) {
        /* Statements */
        return _withOverlapEnvelope_3(_sound, _sustainTime, _transitionTime);
      }, ["sound"]);
      sl.splArityCheck(_envelopeBlock_1, 1, "Initializer: _envelopeBlock_1");
      return _TextureProgram_3(
        _self,
        _envelopeBlock_1,
        sl.annotateFunction(function () {
          /* Statements */
          return _delayTime;
        }, []),
      );
    },
    ["self", "sustainTime", "transitionTime", "overlap"],
  ),
  "{ :self :sustainTime :transitionTime :overlap |\n\t\tlet delayTime = (sustainTime + (transitionTime * 2)) / overlap;\n\t\tlet envelopeBlock = { :sound |\n\t\t\tsound.withOverlapEnvelope(\n\t\t\t\tsustainTime,\n\t\t\t\ttransitionTime\n\t\t\t)\n\t\t};\n\t\tTextureProgram(self, envelopeBlock/1, { delayTime })\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Texture",
  "playEvery",
  ["self/1", "delayTime/0", "aClock"],
  sl.annotateFunction(function (_self_1, _delayTime_0, _aClock) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _delayTime_0, _aClock",
    );
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Block definition: _self_1, _delayTime_0, _aClock",
    ); /* Statements */
    return _repeatEvery_3(
      sl.annotateFunction(function (_currentTime, _nextDelay) {
        /* Statements */
        return _playAt_2(_self_1(_nextDelay), _currentTime);
      }, ["currentTime", "nextDelay"]),
      _delayTime_0,
      _aClock,
    );
  }, ["self/1", "delayTime/0", "aClock"]),
  "{ :self/1 :delayTime/0 :aClock |\n\t\t{ :currentTime :nextDelay |\n\t\t\tself(nextDelay).playAt(currentTime)\n\t\t}.repeatEvery(delayTime/0, aClock)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Texture",
  "playEvery",
  ["self/1", "delayTime/0"],
  sl.annotateFunction(function (_self_1, _delayTime_0) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1, _delayTime_0");
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Block definition: _self_1, _delayTime_0",
    ); /* Statements */
    return _playEvery_3(_self_1, _delayTime_0, _clock_1(_system));
  }, ["self/1", "delayTime/0"]),
  "{ :self/1 :delayTime/0 |\n\t\tplayEvery(self/1, delayTime/0, system.clock)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Texture",
  "spawnTextureProgram",
  ["self", "nextTime"],
  sl.annotateFunction(function (_self, _nextTime) {
    /* Statements */
    return _TextureProgram_3(_self, _identity_1, _nextTime);
  }, ["self", "nextTime"]),
  "{ :self :nextTime |\n\t\tTextureProgram(self, identity/1, nextTime)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Texture",
  "xFadeTextureProgram",
  ["self", "sustainTime", "transitionTime"],
  sl.annotateFunction(function (_self, _sustainTime, _transitionTime) {
    /* Statements */
    return _overlapTextureProgram_4(_self, _sustainTime, _transitionTime, 2n);
  }, ["self", "sustainTime", "transitionTime"]),
  "{ :self :sustainTime :transitionTime |\n\t\tself.overlapTextureProgram(sustainTime, transitionTime, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@At",
  "Texture",
  "collectTextureProgram",
  ["self", "soundBlock/1", "delayTime/0"],
  sl.annotateFunction(function (_self, _soundBlock_1, _delayTime_0) {
    sl.splArityCheck(
      _soundBlock_1,
      1,
      "Block definition: _self, _soundBlock_1, _delayTime_0",
    );
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Block definition: _self, _soundBlock_1, _delayTime_0",
    ); /* Statements */
    let _index = 1n;
    let _endIndex = _size_1(_self);
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "collectTextureProgram: empty collection");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _TextureProgram_3(
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _soundBlock_1(_at_2(_self, _index));
            _index = _plusSign_2(_index, 1n);
            return _answer;
          }, []),
          _identity_1,
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(_index, _endIndex),
              sl.annotateFunction(function () {
                /* Statements */
                return null;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _delayTime_0();
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "soundBlock/1", "delayTime/0"]),
  "{ :self :soundBlock/1 :delayTime/0 |\n\t\tlet index = 1;\n\t\tlet endIndex = self.size;\n\t\tself.isEmpty.if {\n\t\t\tself.error('collectTextureProgram: empty collection')\n\t\t} {\n\t\t\tTextureProgram(\n\t\t\t\t{\n\t\t\t\t\tlet answer = soundBlock(self[index]);\n\t\t\t\t\tindex := index + 1;\n\t\t\t\t\tanswer\n\t\t\t\t},\n\t\t\t\tidentity/1,\n\t\t\t\t{\n\t\t\t\t\t(index > endIndex).if {\n\t\t\t\t\t\tnil\n\t\t\t\t\t} {\n\t\t\t\t\t\tdelayTime()\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t)\n\t\t}\n\t}",
);
