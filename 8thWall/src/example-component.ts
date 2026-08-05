import * as ecs from '@8thwall/ecs'

ecs.registerComponent({
  name: 'Toggle Animation',

  schema: {
    target: ecs.eid,
  },

  stateMachine: ({world, eid, schemaAttribute}) => {

    let isTaunt = true

    ecs.defineState('default')
      .initial()
      .listen(eid, ecs.input.SCREEN_TOUCH_START, () => {
        const {target} = schemaAttribute.get(eid)
        isTaunt = !isTaunt

        ecs.GltfModel.set(world, target, {
          animationClip: isTaunt ? 'taunt' : 'idle',
        })
      })
  }
})