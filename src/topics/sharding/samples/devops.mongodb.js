// Run it in mongosh, connected to mongos. That is the part of MongoDB that knows the rule.
// The three shards are already part of the cluster.

sh.shardCollection('food.orders', { number: 'hashed' })

const food = db.getSiblingDB('food')
food.orders.insertOne({ number: 44, name: 'Meena' })

// Asks one shard, because the shard key is in the question.
food.orders.find({ number: 44 })

// Asks every shard, because the shard key is missing.
food.orders.find({ name: 'Meena' })

// One more shard. The balancer then moves a part of the orders to it.
sh.addShard('shard4/db4-a:27018,db4-b:27018,db4-c:27018')

// How many orders does each shard have?
food.orders.getShardDistribution()
